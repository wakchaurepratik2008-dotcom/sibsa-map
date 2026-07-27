const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

// ---------- Token signing secret ----------
// Never hardcode a fixed secret — anyone reading this source could forge login
// tokens. Prefer an env var (set this in production); otherwise generate a
// random 256-bit secret once and persist it next to the database so it
// survives restarts but is never checked into source control.
function loadOrCreateSecret() {
  if (process.env.MAP_AUTH_SECRET) return process.env.MAP_AUTH_SECRET;
  const dataDir = path.join(__dirname, 'data');
  const secretPath = path.join(dataDir, 'auth-secret.key');
  try {
    if (fs.existsSync(secretPath)) return fs.readFileSync(secretPath, 'utf8').trim();
    if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
    const secret = crypto.randomBytes(48).toString('hex');
    fs.writeFileSync(secretPath, secret, { mode: 0o600 });
    return secret;
  } catch (e) {
    // Fall back to an in-memory secret if the filesystem isn't writable —
    // tokens just won't survive a process restart, which is safe (not silent).
    return crypto.randomBytes(48).toString('hex');
  }
}

const SECRET = loadOrCreateSecret();

// ---------- Password hashing (PBKDF2, built into Node — no bcrypt needed) ----------
function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const hash = crypto.pbkdf2Sync(password, salt, 100000, 64, 'sha512').toString('hex');
  return { hash, salt };
}

function verifyPassword(password, salt, hash) {
  const check = crypto.pbkdf2Sync(password, salt, 100000, 64, 'sha512').toString('hex');
  return crypto.timingSafeEqual(Buffer.from(check), Buffer.from(hash));
}

// ---------- Simple signed token (same idea as JWT, built with HMAC) ----------
function base64url(input) {
  return Buffer.from(input).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function createToken(payload, expiresInSeconds = 60 * 60 * 12) {
  const body = { ...payload, exp: Date.now() + expiresInSeconds * 1000 };
  const bodyStr = base64url(JSON.stringify(body));
  const sig = crypto.createHmac('sha256', SECRET).update(bodyStr).digest('hex');
  return `${bodyStr}.${sig}`;
}

function verifyToken(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const [bodyStr, sig] = token.split('.');
  const expectedSig = crypto.createHmac('sha256', SECRET).update(bodyStr).digest('hex');
  // Use a timing-safe comparison so an attacker can't guess the signature
  // one byte at a time by measuring how long the check takes.
  const sigBuf = Buffer.from(sig || '', 'hex');
  const expectedBuf = Buffer.from(expectedSig, 'hex');
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) return null;
  try {
    const body = JSON.parse(Buffer.from(bodyStr.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString());
    if (Date.now() > body.exp) return null;
    return body;
  } catch (e) {
    return null;
  }
}

module.exports = { hashPassword, verifyPassword, createToken, verifyToken };
