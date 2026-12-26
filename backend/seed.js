"use strict";

const fs = require("node:fs");
const path = require("node:path");

const DB_FILE = path.join(__dirname, "data", "beautynest.db");

for (const suffix of ["", "-wal", "-shm"]) {
  const file = DB_FILE + suffix;
  if (fs.existsSync(file)) fs.unlinkSync(file);
}

const { initDb } = require("./db");
initDb();
console.log("[BeautyNest] Fresh database created at", DB_FILE);
