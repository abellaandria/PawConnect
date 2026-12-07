import app from '../server/app.js';
import { connectDatabase } from '../server/database.js';

export default async function handler(req, res) {
  try {
    await connectDatabase();
  } catch (error) {
    console.error('Database connection failed:', error.name);
    return res.status(503).json({ message: 'The adoption database is unavailable. Try again shortly.' });
  }
  // Vercel passes the captured API pathname as a rewrite parameter.
  const original = new URL(req.url, 'http://localhost');
  const path = original.searchParams.get('__paw_route');
  if (path !== null) {
    original.searchParams.delete('__paw_route');
    req.url = '/api/' + path + original.search;
  }
  return app(req, res);
}
