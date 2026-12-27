// Needs a Docker engine: Testcontainers starts Postgres (and its Ryuk reaper).
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { PostgreSqlContainer } from "@testcontainers/postgresql";
import { pool, migrate, addOrder, listOrders } from "../src/db.js";

let container, db;
before(async () => {
  container = await new PostgreSqlContainer("postgres:16-alpine").start();
  db = pool(container.getConnectionUri());
  await migrate(db);
});
after(async () => {
  await db?.end();
  await container?.stop();
});

test("stores and lists orders", async () => {
  await addOrder(db, "widget");
  const orders = await listOrders(db);
  assert.equal(orders.length, 1);
  assert.equal(orders[0].item, "widget");
});
