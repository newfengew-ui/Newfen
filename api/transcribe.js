const {
  isOriginAllowed,
  setSecurityCorsHeaders,
  getSessionFromReqAsync,
  getClientIp,
  checkAndConsumeRateLimitAsync,
  parseJsonBody,
  logSecurityEvent
} = require('./_lib/security');

const ALLOWED_AUDIO_MIMES = new Set([
  'audio/mpeg', 'audio/mp3', 'audio/ogg', 'audio/wav', 'audio/x-wav',
  'audio/mp4', 'audio/m4a', 'audio/x-m4a', 'audio/webm', 'audio/flac'
]);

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
  if (!sess) { res.status(401).json({ error: 'UNAUTHORIZED', message: 'Требуется вход через Яндекс ID.' }); return; }

  const key = (process.env.BACKUP_API_KEY || '').trim();
  if (!key) {
    res.status(500).json({ error: 'SERVER_CONFIG', message: 'Сервис расшифровки аудио не настроен.' });
    return;
  }

  const rl = await checkAndConsumeRateLimitAsync(sess.user.id, getClientIp(req), false);
  if (!rl.allowed) { res.status(429).json({ error: rl.code, message: rl.message }); return; }
  const body = parseJsonBody(req);
  const b64 = String(body.audioBase64 || '');
  const mime = String(body.mimeType || 'audio/mpeg').split(';')[0].trim().toLowerCase();
  const filename = String(body.filename || 'audio.mp3').replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 80);

  if (!b64 || b64.length > 6_200_000) {
    res.status(413).json({ error: 'AUDIO_TOO_LARGE', message: 'Аудиофайл слишком большой (макс. ~4.5 МБ).' });
    return;
  }
  if (!ALLOWED_AUDIO_MIMES.has(mime)) {
    res.status(415).json({ error: 'UNSUPPORTED_AUDIO', message: 'Поддерживаются MP3, OGG, WAV, M4A, WEBM, FLAC.' });
    return;
  }

  try {
    const buf = Buffer.from(b64, 'base64');
    const form = new FormData();
    form.append('file', new Blob([buf], { type: mime }), filename);
    form.append('model', 'whisper-large-v3-turbo');
    form.append('response_format', 'json');

    const up = await fetch('https://api.groq.com/openai/v1/audio/transcriptions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}` },
      body: form,
      signal: AbortSignal.timeout(40_000)
    });
    if (!up.ok) {
      logSecurityEvent('transcribe_failed', { status: up.status, userId: sess.user.id });
      res.status(502).json({ error: 'TRANSCRIBE_FAILED', message: 'Не удалось расшифровать аудио. Попробуйте позже.' });
      return;
    }
    const data = await up.json();
    const text = String(data.text || '').trim().slice(0, 18000);
    if (!text) {
      res.status(422).json({ error: 'EMPTY_TRANSCRIPT', message: 'Речь в аудиофайле не распознана.' });
      return;
    }
    res.status(200).json({ ok: true, text });
  } catch {
    logSecurityEvent('transcribe_timeout', { userId: sess.user.id });
    res.status(504).json({ error: 'TRANSCRIBE_TIMEOUT', message: 'Превышено время расшифровки аудио.' });
  }
};
