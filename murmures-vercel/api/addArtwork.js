import { neon } from '@neondatabase/serverless';
const sql = neon(process.env.DATABASE_URL);

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { title, description, price, image } = req.body;
  await sql`
    INSERT INTO artworks (title, description, price, image)
    VALUES (${title}, ${description}, ${price}, ${image})
  `;
  res.status(200).json({ success: true });
}