const Database = require('better-sqlite3');
const path = require('path');
const env = process.env;
const dbFile = env.DB_FILE || path.join(__dirname, 'data', 'inventory.db');
const db = new Database(dbFile);
module.exports = db;