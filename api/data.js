import { get, put } from '@vercel/blob';
import { verify } from './_auth.js';

const PATH = 'journal/state.json';

export default async function handler(req, res) {
  if (!verify(req)) return res.status(401).json({ error: 'unauthorized' });
  try {
    if (req.method === 'GET') {
      const r = await get(PATH, { access: 'private' });
      if (!r || r.statusCode !== 200) return res.status(200).json({ state: null });
      const text = await new Response(r.stream).text();
      return res.status(200).json({ state: JSON.parse(text) });
    }
    if (req.method === 'PUT') {
      const state = req.body && req.body.state;
      if (!state) return res.status(400).json({ error: 'no state' });
      await put(PATH, JSON.stringify(state), {
        access: 'private',
        contentType: 'application/json',
        allowOverwrite: true,
        cacheControlMaxAge: 60,
      });
      return res.status(200).json({ ok: true });
    }
    return res.status(405).json({ error: 'method not allowed' });
  } catch (e) {
    return res.status(500).json({ error: String((e && e.message) || e) });
  }
}
