import type { NextApiRequest, NextApiResponse } from "next";
import { randomBytes } from "node:crypto";
import type { DatabaseSync } from "node:sqlite";
import { ephemeral } from "../../lib/data-dir";
import { validate } from "../../lib/enrollment";
import { clientIp, count, limited } from "../../lib/rate";
import { openDb } from "../../lib/registrations";
import { all } from "../../lib/records";
import { getContent } from "../../lib/store";
export const config = { api: { bodyParser: { sizeLimit: "8kb" } } };
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).end();
  }
  if (!req.headers["content-type"]?.includes("application/json"))
    return res.status(415).end();
  // Máy chủ không có ổ đĩa lưu bền: không nhận phiếu, vì phiếu sẽ mất mà người gửi không biết.
  if (ephemeral())
    return res.status(503).json({
      error:
        "Website chưa nhận đăng ký trực tuyến. Vui lòng gọi điện hoặc nhắn tin cho INFIMATH.",
    });
  // Chỉ nhận phiếu gửi từ chính website này.
  const origin = req.headers.origin;
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  if (origin && host && URL.parse(origin)?.host !== host)
    return res.status(403).json({ error: "Yêu cầu không hợp lệ." });
  const form = req.body;
  const lookUp = typeof form?.ref === "string";
  // Giới hạn mỗi địa chỉ: 5 phiếu và 30 lần tra cứu trong 10 phút; cả website 300 phiếu mỗi giờ.
  const ip = clientIp(
    req.headers["x-forwarded-for"],
    req.socket?.remoteAddress,
  );
  const key = (lookUp ? "tra:" : "gui:") + ip;
  if (limited(key, lookUp ? 30 : 5) || (!lookUp && limited("gui:*", 300))) {
    res.setHeader("Retry-After", "600");
    return res.status(429).json({
      error: "Bạn thao tác quá nhiều lần. Vui lòng thử lại sau ít phút.",
    });
  }
  if (lookUp) count(key, 10 * 60_000);
  if (!lookUp) {
    const err = validate(form, {
      schedules: all("schedules"),
      testSessions: (await getContent()).testSessions,
    });
    if (err || form.consent !== true)
      return res
        .status(400)
        .json({ error: err || "Cần đồng ý cho phép liên hệ." });
  }
  let db: DatabaseSync | undefined;
  try {
    db = openDb();
    if (lookUp) {
      const data = db
        .prepare(
          "SELECT status, grade, mode, classCode, kind, slot FROM registrations WHERE ref=?",
        )
        .get(form.ref.trim().toUpperCase().slice(0, 40));
      return data
        ? res.json(data)
        : res.status(404).json({ error: "Không tìm thấy mã đăng ký." });
    }
    count(key, 10 * 60_000);
    count("gui:*", 60 * 60_000);
    const test = form.kind === "test";
    const ref = "INF-" + randomBytes(8).toString("hex").toUpperCase();
    db.prepare(
      "INSERT INTO registrations(ref,name,phone,grade,mode,classCode,note,kind,student,slot) VALUES(?,?,?,?,?,?,?,?,?,?)",
    ).run(
      ref,
      form.name.trim(),
      form.phone.trim(),
      form.grade,
      form.mode,
      form.classCode,
      form.note.trim(),
      test ? "test" : "",
      test ? form.student.trim() : "",
      test ? form.slot : "",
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
