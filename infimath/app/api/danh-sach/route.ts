// Trang tiếp theo của các danh sách chia trang: ?kind=posts|library|teachers&facet=&page=
import { cards, perPage, type CardKind } from "@/lib/cards";

export function GET(req: Request) {
  const p = new URL(req.url).searchParams;
  const kind = p.get("kind") as CardKind;
  if (!(kind in perPage))
    return Response.json({ error: "kind" }, { status: 400 });
  const page = Math.min(
    Math.max(Math.trunc(Number(p.get("page"))) || 1, 1),
    100000,
  );
  return Response.json(
    cards(kind, { facet: p.get("facet")?.slice(0, 60) || undefined, page }),
    { headers: { "Cache-Control": "no-store" } },
  );
}
