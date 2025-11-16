import { neon } from '@neondatabase/serverless';
const sql = neon(process.env.DATABASE_URL);

export default async function handler(req, res) {
  const rows = await sql`SELECT * FROM artworks ORDER BY id DESC`;
  res.status(200).json(rows);
}