import db from "./database.js";

const createOrdersTable = `
  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer TEXT NOT NULL,
    product TEXT NOT NULL,
    amount REAL NOT NULL,
    created_at TEXT NOT NULL
  )
`;

const createReportsTable = `
  CREATE TABLE IF NOT EXISTS reports (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    path TEXT NOT NULL,
    created_at TEXT NOT NULL,
    idempotency_key TEXT UNIQUE
  )
`;

db.exec(createOrdersTable);
db.exec(createReportsTable);

db.exec(`
  CREATE UNIQUE INDEX IF NOT EXISTS idx_reports_idempotency_key
  ON reports(idempotency_key)
  `);

console.log("Orders table created successfully.");
console.log("Reports table created successfully.");
console.log("Unique index on idempotency_key created successfully.");
