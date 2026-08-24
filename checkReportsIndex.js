import db from "./src/db/database.js";

const indexes = db
  .prepare(
    `
      PRAGMA index_list(reports)
    `,
  )
  .all();

console.log(indexes);

for (const index of indexes) {
  const columns = db.prepare(`PRAGMA index_info("${index.name}")`).all();

  console.log({
    name: index.name,
    unique: index.unique,
    columns,
  });
}
