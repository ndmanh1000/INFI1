import { sameOrigin, signOut } from "@/lib/admin/auth";

export async function POST(req: Request) {
  if (!sameOrigin(req))
    return Response.json({ error: "Yêu cầu không hợp lệ." }, { status: 403 });
  await signOut();
  return Response.json({ ok: true });
}
