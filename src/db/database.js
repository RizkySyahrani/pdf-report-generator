import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "fs";
import { dirname, resolve } from "path";
import { fileURLToPath } from "url";

const projectRoot = resolve(fileURLToPath(new URL("../..", import.meta.url)));
const databasePath = process.env.DATABASE_PATH || resolve(projectRoot, "data", "report.db");

mkdirSync(dirname(databasePath), { recursive: true });
const db = new DatabaseSync(databasePath);

export default db;
