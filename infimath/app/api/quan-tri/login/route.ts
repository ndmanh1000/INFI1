import {
  checkPassword,
  configured,
  sameOrigin,
  signIn,
  throttle,
} from "@/lib/admin/auth";

export async function POST(req: Request) {
  if (!sameOrigin(req))
    return Response.json({ error: "Yêu cầu không hợp lệ." }, { status: 403 });
  if (!configured())
    return Response.json(
      { error: "Chưa đặt mật khẩu quản trị (ADMIN_PASSWORD)." },
      { status: 503 },
    );
  const gate = throttle(req);
  if (gate.locked)
    return Response.json(
      { error: "Nhập sai quá nhiều lần. Vui lòng thử lại sau 10 phút." },
      { status: 429 },
    );
  const body = await req.json().catch(() => null);
  if (typeof body?.password !== "string" || !checkPassword(body.password)) {
    gate.fail();
    await new Promise((r) => setTimeout(r, 500));
    return Response.json({ error: "Mật khẩu không đúng." }, { status: 401 });
  }
  gate.ok();
  await signIn();
  return Response.json({ ok: true });
}
