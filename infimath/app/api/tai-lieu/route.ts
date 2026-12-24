// Kho tài liệu của Thư viện: ?level=&grade=&kind=&q=&page=
import { queryDocs } from "@/lib/docs-query";

export function GET(req: Request) {
  const p = new URL(req.url).searchParams;
  const text = (k: string) => (p.get(k) ?? "").slice(0, 100);
  return Response.json(
    queryDocs({
      level: text("level"),
      grade: /^\d{1,2}$/.test(text("grade")) ? text("grade") : "",
      kind: text("kind"),
      q: text("q"),
      page: Math.min(
        Math.max(Math.trunc(Number(p.get("page"))) || 1, 1),
        100000,
      ),
    }),
    { headers: { "Cache-Control": "no-store" } },
  );
}
