import http from "node:http";
import { pool, migrate, listOrders, addOrder } from "./db.js";

const db = pool();
await migrate(db);
const port = Number(process.env.PORT || 3000);

http.createServer(async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  if (req.url === "/api/orders" && req.method === "GET") {
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify(await listOrders(db)));
  } else if (req.url === "/api/orders" && req.method === "POST") {
    let body = "";
    for await (const chunk of req) body += chunk;
    const { item } = JSON.parse(body || "{}");
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify(await addOrder(db, item || "unnamed")));
  } else if (req.url === "/api/hello") {
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ customer: "Globex", message: "hello from the globex backend" }));
  } else if (req.url === "/api/health" && req.method === "GET") {
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ ok: true }));
  } else {
    res.statusCode = 404;
    res.end();
  }
}).listen(port, () => console.log("globex backend on port " + port));
