import db from "./src/db/database.js";

const columns = db
  .prepare(
    `
      PRAGMA table_info(reports)
    `,
  )
  .all();

console.log(columns);
