import { levels, gradeUrl, newsCategories } from "@/lib/content";

// Từ bề rộng này menu hiện đủ trên một hàng, khớp với mốc 1280px trong globals.css.
export const DESKTOP = "(hover: hover) and (min-width: 1280px)";
export type Item = {
  title: string;
  url: string;
  items?: string[][];
  groups?: { title: string; url: string; items: string[][] }[];
};
// Menu chính. Trang chủ không nằm trong menu, bấm logo để về trang chủ.
export const links: Item[] = [
  { title: "Giới thiệu", url: "/gioi-thieu/" },
  {
    title: "Chương trình học",
    url: "/chuong-trinh-hoc/",
    groups: levels.map((l) => ({
      title: l.title,
      url: "/chuong-trinh-hoc/" + l.slug + "/",
      items: l.grades.map((g) => ["Lớp " + g, gradeUrl(g)]),
    })),
  },
  { title: "Đội ngũ giáo viên", url: "/giao-vien/" },
  {
    title: "Thư viện kiến thức",
    url: "/thu-vien/",
    items: levels.map((l) => [l.title, "/thu-vien/" + l.slug + "/"]),
  },
  { title: "App học tập Infimath", url: "/app-hoc-tap/" },
  {
    title: "Tin tức",
    url: "/tin-tuc/",
    items: newsCategories.map((c) => [c.title, "/tin-tuc/" + c.slug + "/"]),
  },
  { title: "Đăng ký test năng lực", url: "/dang-ky-test/" },
  { title: "Liên hệ", url: "/lien-he/" },
];
export type SearchItem = { type: string; title: string; url: string };
// Các trang cố định cho ô tìm kiếm. Bài viết và giáo viên được tìm trên máy chủ (lib/search.ts).
export const staticSearch: SearchItem[] = [
  ...levels.flatMap((l) => [
    {
      type: "Chương trình học",
      title: "Toán " + l.title,
      url: "/chuong-trinh-hoc/" + l.slug + "/",
    },
    ...l.grades.map((g) => ({
      type: "Chương trình học",
      title: "Toán lớp " + g,
      url: gradeUrl(g),
    })),
  ]),
  ...[...links, { url: "/tra-cuu/", title: "Tra cứu đăng ký" }].map((p) => ({
    title: p.title,
    url: p.url,
    type: "Chuyên mục",
  })),
];
// Bỏ dấu tiếng Việt để so khớp từ khóa.
export function norm(t: string) {
  return t
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replaceAll("đ", "d")
    .trim();
}
