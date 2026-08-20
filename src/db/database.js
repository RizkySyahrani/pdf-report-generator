import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync("report.db");

export default db;
