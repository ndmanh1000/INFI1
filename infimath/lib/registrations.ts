// Mở cơ sở dữ liệu đăng ký (SQLite trong thư mục data) và bảo đảm đủ bảng, cột.
import { mkdirSync } from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

export const statuses = ["Đã tiếp nhận", "Đã liên hệ", "Đã xếp lớp"];

export function openDb() {
  const dir = path.resolve(process.env.INFIMATH_DATA_DIR || "./data");
  mkdirSync(dir, { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(path.join(dir, "infimath.sqlite"));
  db.exec(`PRAGMA busy_timeout=4000;
    CREATE TABLE IF NOT EXISTS registrations (
      ref TEXT PRIMARY KEY, name TEXT NOT NULL, phone TEXT NOT NULL, grade TEXT,
      mode TEXT, classCode TEXT, note TEXT, created TEXT DEFAULT CURRENT_TIMESTAMP,
      status TEXT DEFAULT 'Đã tiếp nhận'
    )`);
  // Cơ sở dữ liệu tạo từ bản cũ chưa có các cột của đăng ký test năng lực.
  const columns = db
    .prepare("PRAGMA table_info(registrations)")
    .all()
    .map((c) => c.name);
  for (const col of ["kind", "student", "slot"])
    if (!columns.includes(col))
      db.exec("ALTER TABLE registrations ADD COLUMN " + col + " TEXT");
  return db;
}
