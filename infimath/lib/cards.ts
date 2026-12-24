// Thẻ hiển thị trong các danh sách chia trang (tin tức, bài viết thư viện, giáo viên).
// Dùng chung cho lần dựng trang đầu trên máy chủ và API trả các trang tiếp theo.
import { categoryOf } from "./content";
import { list, type Stored } from "./records";

export type Card = {
  href: string;
  photo: string;
  tag: string;
  date: string;
  title: string;
  summary: string;
};
export type CardKind = "posts" | "library" | "teachers";
export const perPage: Record<CardKind, number> = {
  posts: 9,
  library: 9,
  teachers: 8,
};

const shape: { [K in CardKind]: (v: Stored<K>) => Card } = {
  posts: (p) => ({
    href: "/tin-tuc/" + p.category + "/" + p.slug + "/",
    photo: p.photo,
    tag: categoryOf(p.category)?.title ?? "Tin tức",
    date: p.date,
    title: p.title,
    summary: p.summary,
  }),
  library: (p) => ({
    href: "/thu-vien/" + p.level + "/" + p.slug + "/",
    photo: p.photo,
    tag: "Toán lớp " + p.grade,
    date: p.date,
    title: p.title,
    summary: p.summary,
  }),
  teachers: (t) => ({
    href: "/giao-vien/" + t.slug + "/",
    photo: t.photo,
    tag: "",
    date: "",
    title: t.name,
    summary: t.title,
  }),
};

export function cards<K extends CardKind>(
  kind: K,
  { facet, page = 1, limit }: { facet?: string; page?: number; limit?: number },
) {
  const size = limit ?? perPage[kind];
  const found = list(kind, { facet, limit: size, offset: (page - 1) * size });
  const make = shape[kind] as (v: Stored<K>) => Card;
  return {
    items: found.items.map(make),
    total: found.total,
  };
}
