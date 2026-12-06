const {
  isOriginAllowed,
  setSecurityCorsHeaders,
  getSessionFromReqAsync,
  isAdminUser,
  listPromoCodesAsync,
  createPromoCodeAsync,
  deletePromoCodeAsync,
  redeemPromoCodeAsync,
  getQuotaStatusAsync,
  getImageQuotaStatusAsync,
  hasRedis
} = require('./_lib/security');

module.exports = async function handler(req, res) {
  setSecurityCorsHeaders(req, res);
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.status(204).end();
    return;
  }
  const sess = await getSessionFromReqAsync(req);
  if (!sess) {
    res.status(401).json({ error: 'UNAUTHORIZED', message: 'Требуется вход через Яндекс ID.' });
    return;
  }

  if (req.method === 'GET') {
    if (!isAdminUser(sess.user)) {
      res.status(403).json({ error: 'FORBIDDEN' });
      return;
    }
    const promos = await listPromoCodesAsync();
    res.status(200).json({ ok: true, promos, redisActive: hasRedis() });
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

  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const action = String(body.action || 'redeem');

  if (action === 'redeem') {
    const out = await redeemPromoCodeAsync(sess.user.id, body.code);
    if (!out.ok) {
      res.status(400).json({ ok: false, message: out.message });
      return;
    }
    const [quota, imageQuota] = await Promise.all([
      getQuotaStatusAsync(sess.user.id),
      getImageQuotaStatusAsync(sess.user.id)
    ]);
    res.status(200).json({ ok: true, message: out.message, bonus: out.bonus, quota, imageQuota });
    return;
  }

  if (!isAdminUser(sess.user)) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Доступ только для администратора.' });
    return;
  }

  if (action === 'create') {
    try {
      const promo = await createPromoCodeAsync(body);
      const promos = await listPromoCodesAsync();
      res.status(200).json({ ok: true, promo, promos });
    } catch (err) {
      res.status(400).json({ ok: false, message: err && err.message ? err.message : 'Ошибка создания промокода' });
    }
    return;
  }

  if (action === 'delete') {
    await deletePromoCodeAsync(body.code);
    const promos = await listPromoCodesAsync();
    res.status(200).json({ ok: true, promos });
    return;
  }

  res.status(400).json({ error: 'UNKNOWN_ACTION' });
};
