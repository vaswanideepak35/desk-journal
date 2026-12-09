import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

const user = () => process.env.JOURNAL_USER || '';
const pass = () => process.env.JOURNAL_PASS || '';
const sha = (s) => createHash('sha256').update(String(s)).digest();
const key = () => sha(user() + ':' + pass());

export const checkLogin = (u, p) =>
  Boolean(user() && pass()) && timingSafeEqual(sha(u), sha(user())) && timingSafeEqual(sha(p), sha(pass()));

// Token = expiry timestamp + HMAC signature. Changing your password invalidates every old token.
export const makeToken = () => {
  const body = String(Date.now() + 90 * 864e5);
  return body + '.' + createHmac('sha256', key()).update(body).digest('base64url');
};

export const verify = (req) => {
  if (!user() || !pass()) return false;
  const t = String(req.headers.authorization || '').replace(/^Bearer /, '');
  const [body, sig] = t.split('.');
  if (!body || !sig) return false;
  const good = createHmac('sha256', key()).update(body).digest('base64url');
  if (sig.length !== good.length || !timingSafeEqual(Buffer.from(sig), Buffer.from(good))) return false;
  return Number(body) > Date.now();
};
