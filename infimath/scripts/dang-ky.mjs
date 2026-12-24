import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { loadEnvFile } from "node:process";

if (existsSync(".env.local")) loadEnvFile(".env.local");
const file = resolve(
  process.env.INFIMATH_DATA_DIR || "data",
  "infimath.sqlite",
);
if (!existsSync(file)) {
  console.log("Chưa có đăng ký tại " + file);
  process.exit(0);
}
const [ref, status] = process.argv.slice(2);
const db = new DatabaseSync(file, { readOnly: !status });
try {
  if (status) {
    if (!["Đã liên hệ", "Đã tiếp nhận", "Đã xếp lớp"].includes(status)) {
      throw new Error(
        "Trạng thái hợp lệ gồm Đã tiếp nhận, Đã liên hệ, Đã xếp lớp.",
      );
    }
    const update = db
      .prepare("UPDATE registrations SET status=? WHERE ref=?")
      .run(status, ref.toUpperCase());
    if (!update.changes) throw new Error("Không tìm thấy mã đăng ký.");
  }
  const has = db
    .prepare("PRAGMA table_info(registrations)")
    .all()
    .some((c) => c.name === "kind");
  const fields =
    "SELECT ref,created,name,phone,grade,mode,classCode,note," +
    (has ? "kind,student,slot," : "") +
    "status FROM registrations";
  const rows = ref
    ? db.prepare(fields + " WHERE ref=?").all(ref.toUpperCase())
    : db.prepare(fields + " ORDER BY rowid DESC").all();
  console.table(rows);
} finally {
  db.close();
}
