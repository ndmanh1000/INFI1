import type { NextApiRequest, NextApiResponse } from "next";
import { randomBytes } from "node:crypto";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { validate } from "../../lib/enrollment";
export const config = { api: { bodyParser: { sizeLimit: "8kb" } } };
export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).end();
  }
  if (!req.headers["content-type"]?.includes("application/json"))
    return res.status(415).end();
  const form = req.body;
  const lookUp = typeof form?.ref === "string";
  if (!lookUp) {
    const err = validate(form);
    if (err || form.consent !== true)
      return res
        .status(400)
        .json({ error: err || "Cần đồng ý cho phép liên hệ." });
  }
  let db: DatabaseSync | undefined;
  try {
    const dir = path.resolve(process.env.INFIMATH_DATA_DIR || "./data");
    mkdirSync(dir, { recursive: true, mode: 0o700 });
    db = new DatabaseSync(path.join(dir, "infimath.sqlite"));
    db.exec(`PRAGMA busy_timeout=4000;
      CREATE TABLE IF NOT EXISTS registrations (
        ref TEXT PRIMARY KEY, name TEXT NOT NULL, phone TEXT NOT NULL, grade TEXT,
        mode TEXT, classCode TEXT, note TEXT, created TEXT DEFAULT CURRENT_TIMESTAMP,
        status TEXT DEFAULT 'Đã tiếp nhận'
      )`);
    if (lookUp) {
      const data = db
        .prepare(
          "SELECT status, grade, mode, classCode FROM registrations WHERE ref=?",
        )
        .get(form.ref.trim().toUpperCase());
      return data
        ? res.json(data)
        : res.status(404).json({ error: "Không tìm thấy mã đăng ký." });
    }
    const ref = "INF-" + randomBytes(8).toString("hex").toUpperCase();
    db.prepare(
      "INSERT INTO registrations(ref,name,phone,grade,mode,classCode,note) VALUES(?,?,?,?,?,?,?)",
    ).run(
      ref,
      form.name.trim(),
      form.phone.trim(),
      form.grade,
      form.mode,
      form.classCode,
      form.note.trim(),
    );
    return res.status(201).json({ ref });
  } catch {
    return res
      .status(503)
      .json({ error: "Chưa thể truy cập dữ liệu. Vui lòng thử lại sau." });
  } finally {
    db?.close();
  }
}
