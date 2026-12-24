// Ô tìm kiếm ở đầu trang: ?q=
import { searchRecords } from "@/lib/search";

export function GET(req: Request) {
  const q = (new URL(req.url).searchParams.get("q") ?? "").slice(0, 100);
  return Response.json(
    { items: searchRecords(q) },
    { headers: { "Cache-Control": "no-store" } },
  );
}
