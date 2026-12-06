const crypto = require('node:crypto');
const {
  hasRedis,
  redisCmd,
  isOriginAllowed,
  setSecurityCorsHeaders,
  getSessionFromReqAsync
} = require('./_lib/security');

const localShares = new Map();

module.exports = async function handler(req, res) {
  setSecurityCorsHeaders(req, res);
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.status(204).end();
    return;
  }

  // GET /api/share?id=... is PUBLIC so anyone with the link can view the shared answer/IDE demo
  if (req.method === 'GET') {
    const id = String((req.query && req.query.id) || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 32);
    if (!id) { res.status(400).json({ error: 'MISSING_ID' }); return; }
    let item = null;
    if (hasRedis()) {
      try {
        const raw = await redisCmd(['GET', `fox:share:${id}`]);
        if (raw) item = typeof raw === 'string' ? JSON.parse(raw) : raw;
      } catch {}
    }
    if (!item) item = localShares.get(id) || null;
    if (!item) { res.status(404).json({ error: 'NOT_FOUND', message: 'Ссылка не найдена или устарела.' }); return; }
    res.status(200).json({ ok: true, item });
    return;
  }

  if (req.method !== 'POST') { res.status(405).json({ error: 'Method not allowed' }); return; }
  if (!isOriginAllowed(req)) { res.status(403).json({ error: 'Forbidden origin' }); return; }
  const sess = await getSessionFromReqAsync(req);
  if (!sess) { res.status(401).json({ error: 'UNAUTHORIZED' }); return; }

  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const kind = body.kind === 'ide' ? 'ide' : 'answer';
  const title = String(body.title || 'Fox AI').slice(0, 120);
  const text = kind === 'answer' ? String(body.text || '').slice(0, 30000) : '';
  const ide = kind === 'ide' ? {
    html: String((body.ide && body.ide.html) || '').slice(0, 40000),
    css: String((body.ide && body.ide.css) || '').slice(0, 20000),
    js: String((body.ide && body.ide.js) || '').slice(0, 20000)
  } : null;

  if (kind === 'answer' && !text.trim()) { res.status(400).json({ error: 'EMPTY_SHARE' }); return; }
  const id = crypto.randomBytes(6).toString('base64url');
  const item = { id, kind, title, text, ide, createdAt: Date.now() };

  let persisted = false;
  if (hasRedis()) {
    try {
      await redisCmd(['SET', `fox:share:${id}`, JSON.stringify(item), 'EX', String(60 * 60 * 24 * 30)]);
      persisted = true;
    } catch {}
  }
  localShares.set(id, item);
  res.status(200).json({ ok: true, id, persisted });
};
