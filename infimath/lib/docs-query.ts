// Truy vấn kho tài liệu của Thư viện: lọc theo cấp học, lớp, loại và từ khóa.
import { DOCS_PER_PAGE } from "./documents";
import { gradesOf, list } from "./records";

export function queryDocs(q: {
  level?: string;
  grade?: string;
  kind?: string;
  q?: string;
  page?: number;
  limit?: number;
}) {
  const limit = q.limit ?? DOCS_PER_PAGE;
  return list("documents", {
    facet: q.grade || undefined,
    facets: !q.grade && q.level ? gradesOf(q.level) : undefined,
    facet2: q.kind || undefined,
    q: q.q,
    limit,
    offset: ((q.page ?? 1) - 1) * limit,
  });
}
