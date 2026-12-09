import { Readable } from 'node:stream';
import { get, put } from '@vercel/blob';
import { verify } from './_auth.js';

const NAME = /^[A-Za-z0-9._-]{1,150}$/;

export default async function handler(req, res) {
  if (!verify(req)) return res.status(401).json({ error: 'unauthorized' });
  const name = String((req.query || {}).name || '');
  if (!NAME.test(name)) return res.status(400).json({ error: 'bad name' });
  const path = 'images/' + name;
  try {
    if (req.method === 'POST') {
      const buf = Buffer.isBuffer(req.body) ? req.body : null;
      if (!buf || !buf.length || buf.length > 3e6) return res.status(400).json({ error: 'bad image' });
      await put(path, buf, { access: 'private', contentType: 'image/jpeg', allowOverwrite: true });
      return res.status(200).json({ ok: true });
    }
    if (req.method === 'GET') {
      const r = await get(path, { access: 'private' });
      if (!r || r.statusCode !== 200) return res.status(404).json({ error: 'not found' });
      res.setHeader('Content-Type', 'image/jpeg');
      res.setHeader('Cache-Control', 'private, max-age=86400');
      res.setHeader('X-Content-Type-Options', 'nosniff');
      Readable.fromWeb(r.stream).pipe(res);
      return;
    }
    return res.status(405).json({ error: 'method not allowed' });
  } catch (e) {
    return res.status(500).json({ error: String((e && e.message) || e) });
  }
}
