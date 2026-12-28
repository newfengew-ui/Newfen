const {
  isOriginAllowed,
  setSecurityCorsHeaders,
  getSessionFromReqAsync,
  checkAndConsumeImageLimitAsync,
  refundImageLimitAsync,
  parseJsonBody,
  logSecurityEvent
} = require('./_lib/security');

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
  const prompt = String(body.prompt || '').trim().slice(0, 600);
  if (!prompt) {
    res.status(400).json({ error: 'EMPTY_PROMPT', message: 'Опишите, что нужно нарисовать.' });
    return;
  }

  const lim = await checkAndConsumeImageLimitAsync(sess.user.id);
  if (!lim.allowed) {
    res.status(429).json({ error: 'IMAGE_LIMIT', message: lim.message, imageQuota: lim.quota });
    return;
  }

  const seed = Math.floor(Math.random() * 999999);
  const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=768&height=768&nologo=true&safe=true&seed=${seed}`;

  try {
    const up = await fetch(url, {
      method: 'GET',
      headers: { Accept: 'image/jpeg,image/png,image/webp,*/*' },
      signal: AbortSignal.timeout(40_000)
    });
    if (up.status === 402 || up.status === 429) {
      await refundImageLimitAsync(sess.user.id);
      res.status(429).json({ error: 'GEN_BUSY', message: 'Генератор фото занят — подождите 45 секунд и попробуйте снова.' });
      return;
    }
    if (!up.ok) {
      await refundImageLimitAsync(sess.user.id);
      logSecurityEvent('image_gen_failed', { status: up.status, userId: sess.user.id });
      res.status(502).json({ error: 'IMAGE_UPSTREAM_ERROR', message: 'Не удалось сгенерировать изображение. Попробуйте другой запрос.' });
      return;
    }
    const ct = (up.headers.get('content-type') || 'image/jpeg').split(';')[0].trim().toLowerCase();
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(ct)) {
      await refundImageLimitAsync(sess.user.id);
      res.status(502).json({ error: 'INVALID_IMAGE_TYPE', message: 'Сервер вернул некорректный формат изображения.' });
      return;
    }
    const buf = Buffer.from(await up.arrayBuffer());
    if (buf.length < 1000 || buf.length > 3_000_000) {
      await refundImageLimitAsync(sess.user.id);
      res.status(502).json({ error: 'INVALID_IMAGE_SIZE', message: 'Не удалось получить корректное изображение.' });
      return;
    }
    const dataUrl = `data:${ct};base64,${buf.toString('base64')}`;
    res.status(200).json({ ok: true, dataUrl, imageQuota: lim.quota });
  } catch {
    await refundImageLimitAsync(sess.user.id);
    logSecurityEvent('image_gen_timeout', { userId: sess.user.id });
    res.status(504).json({ error: 'IMAGE_TIMEOUT', message: 'Генерация фото заняла слишком много времени. Попробуйте снова.' });
  }
};
