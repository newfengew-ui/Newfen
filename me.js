const {
  setSecurityCorsHeaders,
  getSessionFromReqAsync,
  getQuotaStatusAsync,
  getImageQuotaStatusAsync,
  getReferralBonusAsync,
  isAdminUser
} = require('../_lib/security');

module.exports = async function handler(req, res) {
  setSecurityCorsHeaders(req, res);
  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }
  const sess = await getSessionFromReqAsync(req);
  if (!sess) {
    res.status(401).json({ authenticated: false });
    return;
  }
  const [quota, imageQuota, referral] = await Promise.all([
    getQuotaStatusAsync(sess.user.id),
    getImageQuotaStatusAsync(sess.user.id),
    getReferralBonusAsync,
  isAdminUser(sess.user.id)
  ]);
  res.status(200).json({
    authenticated: true,
    user: sess.user,
    quota,
    imageQuota,
    referral,
    isAdmin: isAdminUser(sess.user)
  });
};
