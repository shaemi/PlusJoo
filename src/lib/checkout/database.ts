import { DatabaseSync } from "node:sqlite";

let connection: DatabaseSync | undefined;

export function database() {
  if (connection) return connection;
  const path = process.env.CHECKOUT_DB;
  if (!path) throw new Error("Missing CHECKOUT_DB");
  const db = new DatabaseSync(path);
  db.exec(`
    PRAGMA busy_timeout = 5000;
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS challenges (
      id TEXT PRIMARY KEY, phone TEXT NOT NULL, ip_hash TEXT NOT NULL,
      created INTEGER NOT NULL, digest TEXT, attempts INTEGER NOT NULL DEFAULT 0,
      receipt TEXT
    );
    CREATE INDEX IF NOT EXISTS challenge_time ON challenges(created);
    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY, challenge TEXT UNIQUE NOT NULL, created INTEGER NOT NULL,
      phone TEXT NOT NULL, email TEXT NOT NULL, mode TEXT NOT NULL, notes TEXT NOT NULL,
      plan TEXT NOT NULL, amount INTEGER NOT NULL, coupon TEXT NOT NULL,
      gateway TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'pending_payment',
      notify_at INTEGER, failures INTEGER NOT NULL DEFAULT 0
    );
    CREATE INDEX IF NOT EXISTS notification_time ON orders(notify_at);
    CREATE TABLE IF NOT EXISTS chatgpt_sessions (
      id TEXT PRIMARY KEY,
      order_id TEXT NOT NULL,
      email TEXT NOT NULL,
      session_token TEXT NOT NULL,
      created INTEGER NOT NULL
    );
  `);
  connection = db;
  return db;
}

// Keep validation and consumption atomic across simultaneous checkout requests.
export function transaction<T>(work: (db: DatabaseSync) => T) {
  const db = database();
  db.exec("BEGIN IMMEDIATE");
  try {
    const result = work(db);
    db.exec("COMMIT");
    return result;
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}
