// Tìm trong tin tức, bài viết thư viện và giáo viên cho ô tìm kiếm ở đầu trang.
import type { SearchItem } from "./menu";
import { list } from "./records";

export function searchRecords(q: string): SearchItem[] {
  if (q.trim().length < 2) return [];
  return [
    ...list("library", { q, limit: 6 }).items.map((p) => ({
      type: "Thư viện kiến thức",
      title: p.title,
      url: "/thu-vien/" + p.level + "/" + p.slug + "/",
    })),
    ...list("posts", { q, limit: 6 }).items.map((p) => ({
      type: "Tin tức",
      title: p.title,
      url: "/tin-tuc/" + p.category + "/" + p.slug + "/",
    })),
    ...list("teachers", { q, limit: 4 }).items.map((p) => ({
      type: "Giáo viên",
      title: p.name,
      url: "/giao-vien/" + p.slug + "/",
    })),
  ];
}
