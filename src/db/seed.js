import db from "./database.js";

const products = ["laptop", "phone", "keyboard", "mouse", "monitor", "headset"];

const customers = ["alice", "bob", "charlie", "david", "franky", "henry", "bruce"];

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function randomAmount() {
  return Number((Math.random() * 195 + 5).toFixed(2));
}

function randomDate() {
  const now = new Date();

  const dayAgo = Math.floor(Math.random() * 30);

  now.setDate(now.getDate() - dayAgo);

  return now.toISOString();
}

db.exec(`
  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer TEXT,
    product TEXT,
    amount REAL,
    created_at TEXT
  )
`);

db.exec("DELETE FROM orders");

const insertOrder = db.prepare(`
    INSERT INTO orders (
    customer, product, amount, created_at
    )
    VALUES (?, ?, ?, ?)
`);

for (let i = 0; i < 200; i++) {
  const customer = randomItem(customers);
  const product = randomItem(products);
  const amount = randomAmount();
  const created_at = randomDate();
  insertOrder.run(customer, product, amount, created_at);
}

const result = db.prepare("SELECT COUNT(*) AS count FROM orders").get();

console.log(`Seed completed. Orders: ${result.count}.`);
