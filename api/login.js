import { checkLogin, makeToken } from './_auth.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  if (!process.env.JOURNAL_USER || !process.env.JOURNAL_PASS) {
    return res.status(500).json({ error: 'Set JOURNAL_USER and JOURNAL_PASS in Vercel, then redeploy.' });
  }
  const { user, pass } = req.body || {};
  await new Promise((r) => setTimeout(r, 600)); // slows down password guessing
  if (!checkLogin(user || '', pass || '')) return res.status(401).json({ error: 'Wrong username or password' });
  return res.status(200).json({ token: makeToken() });
}
