// Phục vụ các tệp tải lên từ trang quản trị (data/uploads).
// Tệp PDF còn đọc được qua tên không có đuôi, ví dụ /tep/de-lop-9-ab12cd34/,
// để hộp thoại xem tài liệu không bị các trình tăng tốc tải (IDM…) chặn lại.
// Ảnh WebP có thêm bản thu nhỏ qua ?w=480 hoặc ?w=960, và bản JPG để chia sẻ link qua ?og=1.
import { promises as fs } from "node:fs";
import path from "node:path";
import {
  shareImage,
  smallImage,
  types,
  uploadDir,
  validName,
} from "@/lib/admin/uploads";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ name: string }> },
) {
  const { name } = await params;
  if (!validName(name)) return new Response(null, { status: 404 });
  const file = name.includes(".") ? name : name + ".pdf";
  const ext = file.split(".").pop()!;
  if (!types[ext]) return new Response(null, { status: 404 });
  try {
    const query = new URL(req.url).searchParams;
    const width = Number(query.get("w"));
    const share = query.has("og") ? await shareImage(file) : null;
    const data =
      share ??
      (width ? await smallImage(file, width) : null) ??
      (await fs.readFile(path.join(uploadDir(), file)));
    return new Response(new Uint8Array(data), {
      headers: {
        "Content-Type": share ? "image/jpeg" : types[ext],
        "Content-Length": String(data.length),
        // Tên tệp có mã ngẫu nhiên nên nội dung không bao giờ đổi.
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response(null, { status: 404 });
  }
}
