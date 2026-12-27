import pg from "pg";

export function pool(connectionString = process.env.DATABASE_URL) {
  return new pg.Pool({ connectionString });
}

export async function migrate(db) {
  await db.query("CREATE TABLE IF NOT EXISTS orders (id SERIAL PRIMARY KEY, item TEXT NOT NULL)");
}

export async function addOrder(db, item) {
  const { rows } = await db.query("INSERT INTO orders (item) VALUES ($1) RETURNING id, item", [item]);
  return rows[0];
}

export async function listOrders(db) {
  const { rows } = await db.query("SELECT id, item FROM orders ORDER BY id");
  return rows;
}
