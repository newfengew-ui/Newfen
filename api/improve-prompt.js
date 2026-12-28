const {
  isOriginAllowed,
  setSecurityCorsHeaders,
  getSessionFromReqAsync,
  getClientIp,
  checkAndConsumeRateLimitAsync,
  parseJsonBody
} = require('./_lib/security');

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
  const rawPrompt = String(body.prompt || '').trim().slice(0, 1200);
  if (rawPrompt.length < 4) { res.status(400).json({ error: 'TOO_SHORT' }); return; }

  const sysMsg = 'Ты улучшаешь пользовательский запрос для ИИ-ассистента. Перепиши короткий или расплывчатый запрос в чёткое, конкретное и понятное задание на том же языке (2–4 предложения, с указанием структуры, стиля и ключевых деталей). Верни ТОЛЬКО готовый улучшенный текст запроса без кавычек, вступлений и пояснений.';
  const msgs = [{ role: 'system', content: sysMsg }, { role: 'user', content: rawPrompt }];

  const attempts = [];
  if (process.env.PRIMARY_API_KEY) {
    const pk = process.env.PRIMARY_API_KEY.trim();
    attempts.push({ url: 'https://openrouter.ai/api/v1/chat/completions', key: pk, model: 'google/gemma-4-31b-it:free', primary: true });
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
        body: JSON.stringify({ model: att.model, messages: msgs, stream: false, temperature: 0.5, max_tokens: 450 }),
        signal: AbortSignal.timeout(15_000)
      });
      if (!r.ok) continue;
      const d = await r.json();
      let improved = String(d?.choices?.[0]?.message?.content || '').trim();
      improved = improved.replace(/<think>[\s\S]*?<\/think>/gi, '').replace(/^["«]|["»]$/g, '').trim();
      if (improved) {
        res.status(200).json({ ok: true, improved });
        return;
      }
    } catch {}
  }
  res.status(502).json({ error: 'IMPROVE_FAILED', message: 'Не удалось улучшить запрос.' });
};
