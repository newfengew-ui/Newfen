const {
  isOriginAllowed,
  setSecurityCorsHeaders,
  getSessionFromReqAsync,
  parseJsonBody
} = require('./_lib/security');

function isPrivateOrForbiddenHost(hostname) {
  const h = String(hostname || '').toLowerCase().trim();
  if (!h || h === 'localhost' || h.endsWith('.local') || h.endsWith('.internal') || h === '::1' || h === '[::1]') return true;
  if (/^127\./.test(h) || /^10\./.test(h) || /^192\.168\./.test(h) || /^169\.254\./.test(h) || /^0\./.test(h)) return true;
  if (/^172\.(1[6-9]|2\d|3[0-1])\./.test(h)) return true;
  const bare = h.replace(/^\[|\]$/g, '');
  if (/^(fc|fd|fe80|::ffff:)/i.test(bare)) return true;
  if (/^\d+$/.test(bare) || /^0x[0-9a-f]+$/i.test(bare)) return true;
  if (bare === 'metadata.google.internal' || bare === 'metadata') return true;
  return false;
}

function htmlToCleanText(html) {
  const titleM = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleM ? titleM[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim().slice(0, 180) : '';
  let body = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<nav[\s\S]*?<\/nav>/gi, ' ')
    .replace(/<footer[\s\S]*?<\/footer>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/\s+/g, ' ')
    .trim();
  return { title, text: body.slice(0, 12000) };
}


function extractYouTubeId(parsedUrl) {
  const h = parsedUrl.hostname.toLowerCase();
  if (h === 'youtu.be' || h === 'www.youtu.be') return parsedUrl.pathname.replace(/^\/+/, '').split('/')[0];
  if (h.endsWith('youtube.com')) {
    if (parsedUrl.pathname === '/watch') return parsedUrl.searchParams.get('v') || '';
    const m = parsedUrl.pathname.match(/^\/(shorts|embed|live)\/([a-zA-Z0-9_-]{6,15})/);
    if (m) return m[2];
  }
  return '';
}

function fmtSec(sec) {
  const s = Math.max(0, Math.floor(Number(sec) || 0));
  const m = Math.floor(s / 60), r = s % 60;
  return `[${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}]`;
}

async function fetchYouTubeSummaryData(videoId) {
  const watchUrl = `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`;
  const r = await fetch(watchUrl, {
    headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36', 'Accept-Language': 'ru-RU,ru;q=0.9,en;q=0.8' },
    signal: AbortSignal.timeout(10_000)
  });
  if (!r.ok) return null;
  const html = await r.text();
  const titleM = html.match(/<title>([\s\S]*?)<\/title>/i);
  const title = titleM ? titleM[1].replace(/\s*-\s*YouTube$/i, '').trim() : 'YouTube видео';

  let transcript = '';
  const capIdx = html.indexOf('"captionTracks":');
  if (capIdx !== -1) {
    const arrStart = html.indexOf('[', capIdx);
    let arrEnd = -1;
    if (arrStart !== -1) {
      let depth = 0, inStr = false, esc = false;
      for (let i = arrStart; i < Math.min(html.length, arrStart + 40000); i++) {
        const ch = html[i];
        if (inStr) {
          if (esc) esc = false;
          else if (ch === '\\') esc = true;
          else if (ch === '"') inStr = false;
        } else {
          if (ch === '"') inStr = true;
          else if (ch === '[') depth++;
          else if (ch === ']') { depth--; if (depth === 0) { arrEnd = i; break; } }
        }
      }
    }
    if (arrStart !== -1 && arrEnd !== -1) {
      try {
        const tracks = JSON.parse(html.slice(arrStart, arrEnd + 1));
        const track = tracks.find(t => /^ru/i.test(t.languageCode || '')) || tracks.find(t => /^en/i.test(t.languageCode || '')) || tracks[0];
        if (track && track.baseUrl && /^https:\/\/www\.youtube\.com\//.test(track.baseUrl)) {
          const trRes = await fetch(track.baseUrl, { signal: AbortSignal.timeout(8_000) });
          if (trRes.ok) {
            const xml = await trRes.text();
            const lines = [];
            for (const m of xml.matchAll(/<text\s+start="([0-9.]+)"[^>]*>([\s\S]*?)<\/text>/gi)) {
              const txt = m[2].replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
              if (txt) lines.push(`${fmtSec(m[1])} ${txt}`);
              if (lines.join('\n').length > 13000) break;
            }
            transcript = lines.join('\n');
          }
        }
      } catch {}
    }
  }
  const descM = html.match(/"shortDescription":"((?:[^"\\]|\\.)*)"/);
  const desc = descM ? descM[1].replace(/\\n/g, '\n').replace(/\\"/g, '"').slice(0, 2000) : '';
  const content = transcript
    ? `YouTube видео: ${title}\n\nСубтитры с таймкодами:\n${transcript}`
    : (desc ? `YouTube видео: ${title}\n(Субтитры недоступны, приведено описание видео)\n\n${desc}` : '');
  return content ? { title, content: content.slice(0, 14000), isYouTube: true } : null;
}

module.exports = async function handler(req, res) {
  setSecurityCorsHeaders(req, res);
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.status(204).end();
    return;
  }
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }
  if (!isOriginAllowed(req)) {
    res.status(403).json({ error: 'Forbidden origin' });
    return;
  }
  const sess = await getSessionFromReqAsync(req);
  if (!sess) {
    res.status(401).json({ error: 'UNAUTHORIZED', message: 'Требуется вход через Яндекс ID.' });
    return;
  }

  const body = parseJsonBody(req);
  const rawUrl = String(body.url || '').trim();
  let parsed;
  try { parsed = new URL(rawUrl); } catch {
    res.status(400).json({ error: 'INVALID_URL', message: 'Некорректная ссылка.' });
    return;
  }
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    res.status(400).json({ error: 'INVALID_PROTOCOL', message: 'Разрешены только http/https ссылки.' });
    return;
  }
  if (isPrivateOrForbiddenHost(parsed.hostname)) {
    res.status(403).json({ error: 'FORBIDDEN_HOST', message: 'Доступ к локальным и внутренним адресам запрещён.' });
    return;
  }

  const ytId = extractYouTubeId(parsed);
  if (ytId) {
    try {
      const yt = await fetchYouTubeSummaryData(ytId);
      if (yt && yt.content) {
        res.status(200).json({ ok: true, url: parsed.href, title: yt.title, content: yt.content, isYouTube: true });
        return;
      }
    } catch {}
  }

  try {
    const resp = await fetch(parsed.href, {
      method: 'GET',
      redirect: 'follow',
      headers: { 'User-Agent': 'FoxAI-Reader/1.0', Accept: 'text/html,text/plain;q=0.9' },
      signal: AbortSignal.timeout(10_000)
    });
    if (resp.url) {
      const finalHost = new URL(resp.url).hostname;
      if (isPrivateOrForbiddenHost(finalHost)) {
        res.status(403).json({ error: 'FORBIDDEN_REDIRECT' });
        return;
      }
    }
    if (!resp.ok) {
      res.status(502).json({ error: 'FETCH_FAILED', message: `Сайт вернул ошибку ${resp.status}.` });
      return;
    }
    const ct = String(resp.headers.get('content-type') || '').toLowerCase();
    if (!ct.includes('text/html') && !ct.includes('text/plain') && !ct.includes('application/json')) {
      res.status(415).json({ error: 'UNSUPPORTED_CONTENT', message: 'Поддерживаются только веб-страницы и текстовые документы.' });
      return;
    }
    const rawText = (await resp.text()).slice(0, 1_500_000);
    const { title, text } = ct.includes('text/html') ? htmlToCleanText(rawText) : { title: parsed.hostname, text: rawText.slice(0, 12000) };
    if (!text) {
      res.status(422).json({ error: 'EMPTY_PAGE', message: 'Не удалось извлечь текст со страницы (возможно, сайт защищён от чтения).' });
      return;
    }
    res.status(200).json({ ok: true, url: parsed.href, title: title || parsed.hostname, content: text });
  } catch {
    res.status(504).json({ error: 'FETCH_TIMEOUT', message: 'Не удалось загрузить страницу (таймаут или блокировка).' });
  }
};
