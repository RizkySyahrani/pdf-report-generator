import db from "./src/db/database.js";

const columns = db.prepare(`PRAGMA table_info(reports)`).all();

const hasIdempotencyKey = columns.some((column) => column.name === "idempotency_key");

if (!hasIdempotencyKey) {
  db.exec(`
    ALTER TABLE reports
    ADD COLUMN idempotency_key TEXT
  `);

  console.log("Added idempotency_key column.");
} else {
  console.log("idempotency_key column already exists.");
}

db.exec(`
  CREATE UNIQUE INDEX IF NOT EXISTS idx_reports_idempotency_key
  ON reports(idempotency_key)
`);

console.log("Unique index created/verified.");
