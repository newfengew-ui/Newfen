const crypto = require('node:crypto');

const SESSION_COOKIE = 'fox_session';
const STATE_COOKIE = 'fox_oauth_state';
const SESSION_MAX_AGE_SEC = 60 * 60 * 24 * 7; // 7 days
const DAILY_LIMIT = Number(process.env.FOX_DAILY_LIMIT || 50);
const MINUTE_LIMIT = Number(process.env.FOX_MINUTE_LIMIT || 12);
const MAX_BODY_BYTES = Number(process.env.FOX_MAX_BODY_BYTES || 6 * 1024 * 1024);

// Local fallbacks when Upstash Redis is not configured
const dailyStore = new Map();
const minuteStore = new Map();
const revokedSessionsLocal = new Map();
let lastSweepTs = Date.now();

function hasRedis() {
  return Boolean(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN);
}

async function redisCmd(args) {
  if (!hasRedis()) return null;
  const base = process.env.UPSTASH_REDIS_REST_URL.replace(/\/+$/, '');
  const res = await fetch(base, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.UPSTASH_REDIS_REST_TOKEN}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(args),
    signal: AbortSignal.timeout(4000)
  });
  if (!res.ok) throw new Error('REDIS_HTTP_' + res.status);
  const data = await res.json();
  return data ? data.result : null;
}

function logSecurityEvent(event, meta = {}) {
  try {
    console.log(JSON.stringify({ ts: new Date().toISOString(), app: 'fox-ai', event, ...meta }));
  } catch {}
}

function todayKey() {
  const d = new Date();
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(d.getUTCDate()).padStart(2, '0')}`;
}

function sweepStoresIfNeeded(now) {
  if (now - lastSweepTs < 300_000 && dailyStore.size < 2000 && minuteStore.size < 2000 && revokedSessionsLocal.size < 2000) return;
  lastSweepTs = now;
  const today = todayKey();
  for (const [k] of dailyStore) {
    if (!k.endsWith(':' + today)) dailyStore.delete(k);
  }
  for (const [k, arr] of minuteStore) {
    const fresh = arr.filter(ts => now - ts < 60_000);
    if (fresh.length) minuteStore.set(k, fresh);
    else minuteStore.delete(k);
  }
  for (const [sid, exp] of revokedSessionsLocal) {
    if (now > exp) revokedSessionsLocal.delete(sid);
  }
}

function getAllowedOrigin() {
  const raw = (process.env.ALLOWED_ORIGIN || 'https://foxai-sepia.vercel.app').trim().replace(/\/+$/, '');
  try {
    const u = new URL(raw);
    if (u.protocol === 'https:' || u.hostname === 'localhost' || u.hostname === '127.0.0.1') return u.origin;
  } catch {}
  return 'https://foxai-sepia.vercel.app';
}

function isOriginAllowed(req) {
  const fetchSite = String(req.headers['sec-fetch-site'] || '').toLowerCase();
  if (fetchSite && fetchSite !== 'same-origin' && fetchSite !== 'none') return false;
  const allowed = getAllowedOrigin();
  const origin = req.headers.origin;
  if (origin) return origin.replace(/\/+$/, '') === allowed;
  const referer = req.headers.referer;
  if (referer) {
    try { return new URL(referer).origin === allowed; } catch { return false; }
  }
  return false;
}

function setSecurityCorsHeaders(req, res) {
  const allowed = getAllowedOrigin();
  res.setHeader('Access-Control-Allow-Origin', allowed);
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Cache-Control', 'no-store, private');
}

function parseCookies(req) {
  const header = req.headers.cookie || '';
  const out = {};
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    if (k) {
      try { out[k] = decodeURIComponent(v); } catch { out[k] = v; }
    }
  }
  return out;
}

function serializeCookie(name, value, opts = {}) {
  const parts = [`${name}=${encodeURIComponent(value)}`];
  parts.push(`Path=${opts.path || '/'}`);
  if (opts.maxAge !== undefined) parts.push(`Max-Age=${Math.max(0, Math.floor(opts.maxAge))}`);
  if (opts.httpOnly !== false) parts.push('HttpOnly');
  if (opts.secure !== false) parts.push('Secure');
  parts.push(`SameSite=${opts.sameSite || 'Lax'}`);
  return parts.join('; ');
}

function getSessionSecret() {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 16) throw new Error('SESSION_SECRET_MISSING');
  return secret;
}

function signPayload(payloadObj) {
  const secret = getSessionSecret();
  const data = Buffer.from(JSON.stringify(payloadObj), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(data).digest('base64url');
  return `${data}.${sig}`;
}

function verifyPayload(token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [data, sig] = parts;
  let secret;
  try { secret = getSessionSecret(); } catch { return null; }
  const expected = crypto.createHmac('sha256', secret).update(data).digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const obj = JSON.parse(Buffer.from(data, 'base64url').toString('utf8'));
    if (!obj || (obj.exp && Date.now() > obj.exp)) return null;
    return obj;
  } catch {
    return null;
  }
}

async function revokeSessionId(sid, expMs) {
  if (!sid || typeof sid !== 'string') return;
  const ttlSec = Math.max(60, Math.min(SESSION_MAX_AGE_SEC, Math.ceil(((expMs || (Date.now() + SESSION_MAX_AGE_SEC * 1000)) - Date.now()) / 1000)));
  revokedSessionsLocal.set(sid, Date.now() + ttlSec * 1000);
  if (hasRedis()) {
    try { await redisCmd(['SET', `fox:revoked:${sid}`, '1', 'EX', String(ttlSec)]); } catch {}
  }
}

async function isSessionRevoked(sid) {
  if (!sid) return false;
  const localExp = revokedSessionsLocal.get(sid);
  if (localExp && Date.now() < localExp) return true;
  if (hasRedis()) {
    try {
      const r = await redisCmd(['GET', `fox:revoked:${sid}`]);
      if (r === '1') {
        revokedSessionsLocal.set(sid, Date.now() + 600_000);
        return true;
      }
    } catch {}
  }
  return false;
}

function getSessionFromReq(req) {
  const cookies = parseCookies(req);
  const sess = verifyPayload(cookies[SESSION_COOKIE]);
  if (!sess || !sess.user || !sess.user.id) return null;
  if (sess.sid && revokedSessionsLocal.has(sess.sid) && Date.now() < revokedSessionsLocal.get(sess.sid)) return null;
  return sess;
}

async function getSessionFromReqAsync(req) {
  const sess = getSessionFromReq(req);
  if (!sess) return null;
  if (sess.sid && await isSessionRevoked(sess.sid)) return null;
  return sess;
}

function getClientIp(req) {
  const xff = req.headers['x-forwarded-for'];
  if (typeof xff === 'string' && xff.trim()) return xff.split(',')[0].trim();
  return req.socket?.remoteAddress || 'unknown';
}

async function getQuotaStatusAsync(userId) {
  const bonus = await getReferralBonusAsync(userId);
  const effLimit = DAILY_LIMIT + bonus.bonusReq;
  const dk = `fox:rl:day:${userId}:${todayKey()}`;
  if (hasRedis()) {
    try {
      const val = Number(await redisCmd(['GET', dk])) || 0;
      return { used: val, limit: effLimit, remaining: Math.max(0, effLimit - val) };
    } catch {}
  }
  const used = dailyStore.get(`${userId}:${todayKey()}`) || 0;
  return { used, limit: effLimit, remaining: Math.max(0, effLimit - used) };
}

function getQuotaStatus(userId) {
  const used = dailyStore.get(`${userId}:${todayKey()}`) || 0;
  return { used, limit: DAILY_LIMIT, remaining: Math.max(0, DAILY_LIMIT - used) };
}

async function checkAndConsumeRateLimitAsync(userId, ip, consumeDaily = true) {
  const bonus = await getReferralBonusAsync(userId);
  const effLimit = DAILY_LIMIT + bonus.bonusReq;
  if (hasRedis()) {
    try {
      const minBucket = Math.floor(Date.now() / 60_000);
      const mk = `fox:rl:min:${userId}:${ip}:${minBucket}`;
      const mCount = Number(await redisCmd(['INCR', mk])) || 1;
      if (mCount === 1) await redisCmd(['EXPIRE', mk, '90']);
      if (mCount > MINUTE_LIMIT) {
        return { allowed: false, code: 'MINUTE_LIMIT', message: 'Слишком много запросов подряд. Подождите минуту.' };
      }
      const dk = `fox:rl:day:${userId}:${todayKey()}`;
      let dCount = Number(await redisCmd(['GET', dk])) || 0;
      if (consumeDaily) {
        if (dCount >= effLimit) {
          return { allowed: false, code: 'DAILY_LIMIT', message: `Дневной лимит (${effLimit} запросов) исчерпан до завтра.` };
        }
        dCount = Number(await redisCmd(['INCR', dk])) || (dCount + 1);
        if (dCount === 1) await redisCmd(['EXPIRE', dk, '90000']);
      }
      return { allowed: true, quota: { used: dCount, limit: effLimit, remaining: Math.max(0, effLimit - dCount) } };
    } catch {
      // Fallback to local memory on transient Redis error
    }
  }
  return checkAndConsumeRateLimit(userId, ip, consumeDaily, effLimit);
}

function checkAndConsumeRateLimit(userId, ip, consumeDaily = true, customLimit = DAILY_LIMIT) {
  const effLimit = Number(customLimit) || DAILY_LIMIT;
  const now = Date.now();
  sweepStoresIfNeeded(now);
  const minKey = `${userId}:${ip}`;
  const bucket = (minuteStore.get(minKey) || []).filter(ts => now - ts < 60_000);
  if (bucket.length >= MINUTE_LIMIT) {
    return { allowed: false, code: 'MINUTE_LIMIT', message: 'Слишком много запросов подряд. Подождите минуту.' };
  }
  const dk = `${userId}:${todayKey()}`;
  const used = dailyStore.get(dk) || 0;
  if (consumeDaily && used >= effLimit) {
    return { allowed: false, code: 'DAILY_LIMIT', message: `Дневной лимит (${effLimit} запросов) исчерпан до завтра.` };
  }
  bucket.push(now);
  minuteStore.set(minKey, bucket);
  if (consumeDaily) dailyStore.set(dk, used + 1);
  return { allowed: true, quota: { used: consumeDaily ? used + 1 : used, limit: effLimit, remaining: Math.max(0, effLimit - (consumeDaily ? used + 1 : used)) } };
}


const REF_COOKIE = 'fox_ref';
const BASE_IMAGE_DAILY_LIMIT = Number(process.env.FOX_IMAGE_DAILY_LIMIT || 3);
const imageDailyStore = new Map();
const referralBonusStore = new Map(); // userId -> { count, bonusReq, bonusImg }
const referredUsersLocal = new Set();

async function getReferralBonusAsync(userId) {
  if (!userId) return { count: 0, bonusReq: 0, bonusImg: 0 };
  if (hasRedis()) {
    try {
      const raw = await redisCmd(['GET', `fox:ref:bonus:${userId}`]);
      if (raw) {
        const obj = typeof raw === 'string' ? JSON.parse(raw) : raw;
        return { count: Number(obj.count) || 0, bonusReq: Number(obj.bonusReq) || 0, bonusImg: Number(obj.bonusImg) || 0 };
      }
    } catch {}
  }
  return referralBonusStore.get(userId) || { count: 0, bonusReq: 0, bonusImg: 0 };
}

async function grantReferralBonusAsync(referrerId, newUserId) {
  if (!referrerId || !newUserId || referrerId === newUserId) return false;
  const cleanRef = String(referrerId).replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
  const cleanNew = String(newUserId).replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
  if (!cleanRef || !cleanNew || cleanRef === cleanNew) return false;

  // Prevent duplicate referral grants for the same invited user
  if (hasRedis()) {
    try {
      const claimed = await redisCmd(['SET', `fox:ref:claimed:${cleanNew}`, cleanRef, 'NX', 'EX', String(60 * 60 * 24 * 365)]);
      if (claimed !== 'OK') return false;
      for (const uid of [cleanRef, cleanNew]) {
        const cur = await getReferralBonusAsync(uid);
        const next = {
          count: cur.count + (uid === cleanRef ? 1 : 0),
          bonusReq: Math.min(200, cur.bonusReq + 10),
          bonusImg: Math.min(20, cur.bonusImg + 1)
        };
        await redisCmd(['SET', `fox:ref:bonus:${uid}`, JSON.stringify(next)]);
      }
      return true;
    } catch {}
  }
  if (referredUsersLocal.has(cleanNew)) return false;
  referredUsersLocal.add(cleanNew);
  for (const uid of [cleanRef, cleanNew]) {
    const cur = referralBonusStore.get(uid) || { count: 0, bonusReq: 0, bonusImg: 0 };
    referralBonusStore.set(uid, {
      count: cur.count + (uid === cleanRef ? 1 : 0),
      bonusReq: Math.min(200, cur.bonusReq + 10),
      bonusImg: Math.min(20, cur.bonusImg + 1)
    });
  }
  return true;
}

async function getImageQuotaStatusAsync(userId) {
  const bonus = await getReferralBonusAsync(userId);
  const limit = BASE_IMAGE_DAILY_LIMIT + bonus.bonusImg;
  const dk = `fox:img:day:${userId}:${todayKey()}`;
  if (hasRedis()) {
    try {
      const used = Number(await redisCmd(['GET', dk])) || 0;
      return { used, limit, remaining: Math.max(0, limit - used) };
    } catch {}
  }
  const used = imageDailyStore.get(`${userId}:${todayKey()}`) || 0;
  return { used, limit, remaining: Math.max(0, limit - used) };
}

async function checkAndConsumeImageLimitAsync(userId) {
  const bonus = await getReferralBonusAsync(userId);
  const limit = BASE_IMAGE_DAILY_LIMIT + bonus.bonusImg;
  const dk = `fox:img:day:${userId}:${todayKey()}`;
  if (hasRedis()) {
    try {
      const cur = Number(await redisCmd(['GET', dk])) || 0;
      if (cur >= limit) return { allowed: false, quota: { used: cur, limit, remaining: 0 }, message: `Дневной лимит генерации фото (${limit}) исчерпан. Пригласите друга, чтобы получить +1 фото.` };
      const next = Number(await redisCmd(['INCR', dk])) || (cur + 1);
      if (next === 1) await redisCmd(['EXPIRE', dk, '90000']);
      return { allowed: true, quota: { used: next, limit, remaining: Math.max(0, limit - next) } };
    } catch {}
  }
  const lk = `${userId}:${todayKey()}`;
  const cur = imageDailyStore.get(lk) || 0;
  if (cur >= limit) return { allowed: false, quota: { used: cur, limit, remaining: 0 }, message: `Дневной лимит генерации фото (${limit}) исчерпан. Пригласите друга, чтобы получить +1 фото.` };
  imageDailyStore.set(lk, cur + 1);
  return { allowed: true, quota: { used: cur + 1, limit, remaining: Math.max(0, limit - (cur + 1)) } };
}


const ADMIN_EMAIL = String(process.env.ADMIN_EMAIL || 'newf3n@yandex.ru').replace(/^@+/, '').trim().toLowerCase();
const promoCodesLocal = new Map(); // CODE -> { code, bonusReq, bonusImg, maxUses, usedCount, createdAt }
const promoClaimsLocal = new Set(); // `${code}:${userId}`

function isAdminUser(user) {
  if (!user) return false;
  const email = String(user.email || '').replace(/^@+/, '').trim().toLowerCase();
  const login = String(user.login || '').replace(/^@+/, '').trim().toLowerCase();
  const adminLogin = ADMIN_EMAIL.split('@')[0];
  return (email && email === ADMIN_EMAIL) || (login && (login === ADMIN_EMAIL || login === adminLogin));
}

async function listPromoCodesAsync() {
  if (hasRedis()) {
    try {
      const raw = await redisCmd(['GET', 'fox:promos:list']);
      if (raw) {
        const arr = typeof raw === 'string' ? JSON.parse(raw) : raw;
        if (Array.isArray(arr)) return arr;
      }
    } catch {}
  }
  return Array.from(promoCodesLocal.values());
}

async function savePromoListAsync(list) {
  promoCodesLocal.clear();
  for (const p of list) promoCodesLocal.set(p.code, p);
  if (hasRedis()) {
    try { await redisCmd(['SET', 'fox:promos:list', JSON.stringify(list)]); } catch {}
  }
}

async function createPromoCodeAsync({ code, bonusReq, bonusImg, maxUses }) {
  const cleanCode = String(code || '').toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 24);
  if (cleanCode.length < 3) throw new Error('Код должен содержать минимум 3 символа (латиница/цифры)');
  const bReq = Math.max(0, Math.min(200, Math.round(Number(bonusReq) || 0)));
  const bImg = Math.max(0, Math.min(30, Math.round(Number(bonusImg) || 0)));
  const mUses = Math.max(1, Math.min(10000, Math.round(Number(maxUses) || 50)));
  if (bReq === 0 && bImg === 0) throw new Error('Укажите бонус запросов или фото');
  const list = await listPromoCodesAsync();
  const filtered = list.filter(p => p.code !== cleanCode);
  const item = { code: cleanCode, bonusReq: bReq, bonusImg: bImg, maxUses: mUses, usedCount: 0, createdAt: Date.now() };
  filtered.unshift(item);
  await savePromoListAsync(filtered.slice(0, 50));
  return item;
}

async function deletePromoCodeAsync(code) {
  const cleanCode = String(code || '').toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 24);
  const list = await listPromoCodesAsync();
  await savePromoListAsync(list.filter(p => p.code !== cleanCode));
  return true;
}

async function redeemPromoCodeAsync(userId, rawCode) {
  const cleanCode = String(rawCode || '').toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 24);
  if (!cleanCode) return { ok: false, message: 'Введите промокод.' };
  const list = await listPromoCodesAsync();
  const promo = list.find(p => p.code === cleanCode);
  if (!promo) return { ok: false, message: 'Промокод не найден.' };
  if (promo.usedCount >= promo.maxUses) return { ok: false, message: 'Лимит активаций этого промокода исчерпан.' };

  const claimKey = `${cleanCode}:${userId}`;
  let claimedViaRedis = false;
  if (hasRedis()) {
    try {
      const ok = await redisCmd(['SET', `fox:promo:claim:${claimKey}`, '1', 'NX', 'EX', String(60 * 60 * 24 * 365)]);
      if (ok !== 'OK') return { ok: false, message: 'Вы уже активировали этот промокод.' };
      claimedViaRedis = true;
    } catch {}
  }
  if (!claimedViaRedis) {
    if (promoClaimsLocal.has(claimKey)) return { ok: false, message: 'Вы уже активировали этот промокод.' };
    promoClaimsLocal.add(claimKey);
  }

  promo.usedCount = (Number(promo.usedCount) || 0) + 1;
  await savePromoListAsync(list);

  // Add bonus to user's bonus bucket
  const cur = await getReferralBonusAsync(userId);
  const next = {
    count: cur.count,
    bonusReq: Math.min(500, cur.bonusReq + promo.bonusReq),
    bonusImg: Math.min(50, cur.bonusImg + promo.bonusImg)
  };
  referralBonusStore.set(userId, next);
  if (hasRedis()) {
    try { await redisCmd(['SET', `fox:ref:bonus:${userId}`, JSON.stringify(next)]); } catch {}
  }
  return { ok: true, promo, bonus: next, message: `Промокод ${cleanCode} активирован! +${promo.bonusReq} запросов, +${promo.bonusImg} фото.` };
}


function parseJsonBody(req) {
  if (!req || req.body == null) return {};
  if (typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') {
    try { const parsed = JSON.parse(req.body); return parsed && typeof parsed === 'object' ? parsed : {}; } catch { return {}; }
  }
  return {};
}

function getQueryParam(req, name) {
  if (req && req.query && req.query[name] !== undefined) {
    const v = req.query[name];
    return Array.isArray(v) ? String(v[0] || '') : String(v || '');
  }
  try {
    const u = new URL(String((req && req.url) || '/'), 'https://fox.local');
    return u.searchParams.get(name) || '';
  } catch {
    return '';
  }
}

async function refundImageLimitAsync(userId) {
  if (!userId) return;
  const dk = `fox:img:day:${userId}:${todayKey()}`;
  if (hasRedis()) {
    try {
      const cur = Number(await redisCmd(['GET', dk])) || 0;
      if (cur > 0) await redisCmd(['DECR', dk]);
      return;
    } catch {}
  }
  const lk = `${userId}:${todayKey()}`;
  const cur = imageDailyStore.get(lk) || 0;
  if (cur > 0) imageDailyStore.set(lk, cur - 1);
}

module.exports = {
  parseJsonBody,
  getQueryParam,
  refundImageLimitAsync,
  isAdminUser,
  listPromoCodesAsync,
  createPromoCodeAsync,
  deletePromoCodeAsync,
  redeemPromoCodeAsync,
  REF_COOKIE,
  BASE_IMAGE_DAILY_LIMIT,
  getReferralBonusAsync,
  grantReferralBonusAsync,
  getImageQuotaStatusAsync,
  checkAndConsumeImageLimitAsync,
  SESSION_COOKIE,
  STATE_COOKIE,
  SESSION_MAX_AGE_SEC,
  DAILY_LIMIT,
  MAX_BODY_BYTES,
  hasRedis,
  redisCmd,
  logSecurityEvent,
  getAllowedOrigin,
  isOriginAllowed,
  setSecurityCorsHeaders,
  parseCookies,
  serializeCookie,
  signPayload,
  verifyPayload,
  revokeSessionId,
  isSessionRevoked,
  getSessionFromReq,
  getSessionFromReqAsync,
  getClientIp,
  getQuotaStatus,
  getQuotaStatusAsync,
  checkAndConsumeRateLimit,
  checkAndConsumeRateLimitAsync
};
