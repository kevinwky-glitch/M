import { neon } from '@neondatabase/serverless';
const sql = neon(process.env.DATABASE_URL);

export default async function handler(req, res) {
  if (req.method !== 'DELETE') return res.status(405).end();
  const { id } = req.body;
  await sql`DELETE FROM artworks WHERE id = ${id}`;
  res.status(200).json({ success: true });
}