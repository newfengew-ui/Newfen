const {
  isOriginAllowed,
  setSecurityCorsHeaders,
  getSessionFromReqAsync,
  getClientIp,
  checkAndConsumeRateLimitAsync,
  parseJsonBody
} = require('./_lib/security');

const REWRITE_STYLE_MAP = {
  shorter: 'Сократи выделенный фрагмент примерно вдвое, сохранив главную мысль и факты. Сделай текст плотным и без воды.',
  simpler: 'Перепиши фрагмент максимально простым, понятным и живым языком, без сложных терминов и канцеляризмов.',
  formal: 'Перепиши фрагмент в более деловом, грамотном, уверенном и профессиональном стиле.',
  rewrite: 'Перепиши фрагмент свежо и выразительно, улучшив ритм и ясность, но сохранив исходный смысл.'
};

module.exports = async function handler(req, res) {
  setSecurityCorsHeaders(req, res);
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.status(204).end();
    return;
  }
  if (req.method !== 'POST') { res.status(405).json({ error: 'Method not allowed' }); return; }
  if (!isOriginAllowed(req)) { res.status(403).json({ error: 'Forbidden origin' }); return; }
  const sess = await getSessionFromReqAsync(req);
  if (!sess) { res.status(401).json({ error: 'UNAUTHORIZED' }); return; }

  const rl = await checkAndConsumeRateLimitAsync(sess.user.id, getClientIp(req), false);
  if (!rl.allowed) { res.status(429).json({ error: rl.code, message: rl.message }); return; }

  const body = parseJsonBody(req);
  const mode = ['improve', 'rewrite', 'podcast'].includes(body.mode) ? body.mode : 'improve';

  let sysMsg = '';
  let userMsg = '';
  let maxTokens = 450;

  if (mode === 'rewrite') {
    const snippet = String(body.text || '').trim().slice(0, 4000);
    if (snippet.length < 3) { res.status(400).json({ error: 'TOO_SHORT' }); return; }
    const style = String(body.style || 'rewrite');
    const customInstr = String(body.instruction || '').trim().slice(0, 300);
    const rule = customInstr ? `Выполни точную правку: ${customInstr}` : (REWRITE_STYLE_MAP[style] || REWRITE_STYLE_MAP.rewrite);
    sysMsg = `Ты редактор текста в Fox AI. ${rule} Верни ТОЛЬКО готовый переписанный фрагмент на том же языке, без кавычек, без вступлений и без комментариев.`;
    userMsg = snippet;
    maxTokens = 900;
  } else if (mode === 'podcast') {
    const source = String(body.text || '').trim().slice(0, 8000);
    if (source.length < 20) { res.status(400).json({ error: 'TOO_SHORT', message: 'Текст слишком короткий для подкаста.' }); return; }
    sysMsg = 'Ты сценарист короткого аудио-подкаста Fox AI. Преврати исходный текст в живой, увлекательный 2-минутный диалог двух ведущих (А и Б) на русском языке: 8–12 коротких реплик без markdown, без звёздочек, без эмодзи. Формат ответа — СТРОГО валидный JSON-массив: [{"speaker":"А","text":"..."},{"speaker":"Б","text":"..."}]. Никакого текста вне JSON.';
    userMsg = source;
    maxTokens = 1400;
  } else {
    const rawPrompt = String(body.prompt || '').trim().slice(0, 1200);
    if (rawPrompt.length < 4) { res.status(400).json({ error: 'TOO_SHORT' }); return; }
    sysMsg = 'Ты улучшаешь пользовательский запрос для ИИ-ассистента. Перепиши короткий или расплывчатый запрос в чёткое, конкретное и понятное задание на том же языке (2–4 предложения, с указанием структуры, стиля и ключевых деталей). Верни ТОЛЬКО готовый улучшенный текст запроса без кавычек, вступлений и пояснений.';
    userMsg = rawPrompt;
  }

  const msgs = [{ role: 'system', content: sysMsg }, { role: 'user', content: userMsg }];
  const attempts = [];
  if (process.env.PRIMARY_API_KEY) {
    const pk = process.env.PRIMARY_API_KEY.trim();
    attempts.push({ url: 'https://openrouter.ai/api/v1/chat/completions', key: pk, model: 'nvidia/nemotron-3.5-lightning:free', primary: true });
      attempts.push({ url: 'https://openrouter.ai/api/v1/chat/completions', key: pk, model: 'google/gemma-4-26b-a4b-it:free', primary: true });
    attempts.push({ url: 'https://openrouter.ai/api/v1/chat/completions', key: pk, model: 'openrouter/free', primary: true });
  }
  if (process.env.BACKUP_API_KEY) {
    attempts.push({ url: 'https://api.groq.com/openai/v1/chat/completions', key: process.env.BACKUP_API_KEY.trim(), model: 'openai/gpt-oss-20b', primary: false });
  }

  for (const att of attempts) {
    try {
      const headers = { 'Content-Type': 'application/json', Authorization: `Bearer ${att.key}` };
      if (att.primary) { headers['HTTP-Referer'] = 'https://foxai-sepia.vercel.app'; headers['X-Title'] = 'Fox AI'; }
      const r = await fetch(att.url, {
        method: 'POST',
        headers,
        body: JSON.stringify(Object.assign({ model: att.model, messages: msgs, stream: false, temperature: mode === 'podcast' ? 0.7 : 0.5, max_tokens: maxTokens }, att.primary ? { reasoning: { enabled: false } } : {})),
        signal: AbortSignal.timeout(10_000)
      });
      if (!r.ok) continue;
      const d = await r.json();
      let out = String(d?.choices?.[0]?.message?.content || '').trim();
      out = out.replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
      if (!out) continue;

      if (mode === 'podcast') {
        const jm = out.match(/\[[\s\S]*\]/);
        if (!jm) continue;
        try {
          const parsed = JSON.parse(jm[0]);
          const lines = Array.isArray(parsed)
            ? parsed.filter(x => x && typeof x.text === 'string' && x.text.trim()).slice(0, 16)
                .map((x, idx) => ({ speaker: x.speaker === 'Б' || idx % 2 === 1 ? 'Б' : 'А', text: x.text.trim().slice(0, 500) }))
            : [];
          if (lines.length >= 2) {
            res.status(200).json({ ok: true, lines });
            return;
          }
        } catch {}
        continue;
      }

      out = out.replace(/^["«]|["»]$/g, '').trim();
      if (mode === 'rewrite') {
        res.status(200).json({ ok: true, rewritten: out });
      } else {
        res.status(200).json({ ok: true, improved: out });
      }
      return;
    } catch {}
  }
  res.status(502).json({ error: 'AI_HELPER_FAILED', message: 'Не удалось обработать запрос. Попробуйте позже.' });
};
