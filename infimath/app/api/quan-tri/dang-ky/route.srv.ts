import { guard } from "@/lib/admin/auth";
import { openDb, statuses } from "@/lib/registrations";

const headers = { "Cache-Control": "no-store" };

// Danh sách đăng ký tư vấn và đăng ký test, mới nhất trước.
export async function GET(req: Request) {
  const denied = await guard(req);
  if (denied) return denied;
  const db = openDb();
  try {
    const rows = db
      .prepare(
        "SELECT ref,created,name,phone,grade,mode,classCode,note,kind,student,slot,status FROM registrations ORDER BY rowid DESC LIMIT 2000",
      )
      .all();
    return Response.json({ rows, statuses }, { headers });
  } finally {
    db.close();
  }
}

// Đổi trạng thái một đăng ký: { ref, status }.
export async function PATCH(req: Request) {
  const denied = await guard(req);
  if (denied) return denied;
  const body = await req.json().catch(() => null);
  if (typeof body?.ref !== "string" || !statuses.includes(body.status))
    return Response.json({ error: "Dữ liệu không hợp lệ." }, { status: 400 });
  const db = openDb();
  try {
    const done = db
      .prepare("UPDATE registrations SET status=? WHERE ref=?")
      .run(body.status, body.ref);
    return done.changes
      ? Response.json({ ok: true }, { headers })
      : Response.json({ error: "Không tìm thấy mã đăng ký." }, { status: 404 });
  } finally {
    db.close();
  }
}

// Xóa hẳn một phiếu đăng ký (khi phụ huynh yêu cầu hoặc phiếu đã hết cần dùng): { ref }.
export async function DELETE(req: Request) {
  const denied = await guard(req);
  if (denied) return denied;
  const body = await req.json().catch(() => null);
  if (typeof body?.ref !== "string")
    return Response.json({ error: "Dữ liệu không hợp lệ." }, { status: 400 });
  const db = openDb();
  try {
    const done = db
      .prepare("DELETE FROM registrations WHERE ref=?")
      .run(body.ref);
    return done.changes
      ? Response.json({ ok: true }, { headers })
      : Response.json({ error: "Không tìm thấy mã đăng ký." }, { status: 404 });
  } finally {
    db.close();
  }
}
