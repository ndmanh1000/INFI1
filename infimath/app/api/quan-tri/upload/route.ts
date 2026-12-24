import { guard } from "@/lib/admin/auth";
import { saveUpload } from "@/lib/admin/uploads";

export async function POST(req: Request) {
  const denied = await guard(req);
  if (denied) return denied;
  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File) || !file.size)
    return Response.json({ error: "Chưa chọn tệp." }, { status: 400 });
  try {
    return Response.json(
      await saveUpload(file.name, Buffer.from(await file.arrayBuffer())),
    );
  } catch (e) {
    return Response.json(
      { error: e instanceof Error ? e.message : "Không lưu được tệp." },
      { status: 400 },
    );
  }
}
