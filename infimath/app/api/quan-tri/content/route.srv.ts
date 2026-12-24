import { revalidatePath } from "next/cache";
import { guard } from "@/lib/admin/auth";
import { clean, sectionOf } from "@/lib/admin/schema";
import type { Content } from "@/lib/content";
import { getContent, resetSection, saveSection } from "@/lib/store";

const headers = { "Cache-Control": "no-store" };

// Toàn bộ nội dung hiện tại, để trang quản trị đổ vào form.
export async function GET(req: Request) {
  return (await guard(req)) ?? Response.json(await getContent(), { headers });
}

// Lưu một mục: { section, value }. Gửi reset: true để quay về nội dung mặc định.
export async function PUT(req: Request) {
  const denied = await guard(req);
  if (denied) return denied;
  const body = await req.json().catch(() => null);
  const def = sectionOf(String(body?.section));
  if (!def || def.store)
    return Response.json({ error: "Không có mục này." }, { status: 400 });
  const key = def.key as keyof Content;
  if (body.reset === true) await resetSection(key);
  else {
    const result = clean(def, body.value, await getContent());
    if ("error" in result)
      return Response.json({ error: result.error }, { status: 400 });
    await saveSection(key, result.value as never);
  }
  // Dựng lại mọi trang ở lần truy cập kế tiếp để hiện nội dung mới.
  revalidatePath("/", "layout");
  const content = await getContent();
  return Response.json({ value: content[key] }, { headers });
}
