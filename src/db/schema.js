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

db.exec(createOrdersTable);

console.log("Orders table created successfully.");
