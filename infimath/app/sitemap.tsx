import type { MetadataRoute } from "next";
import { gradeUrl, levels, newsCategories } from "@/lib/content";
import { stamps } from "@/lib/records";
import { siteUrl } from "@/lib/seo";

// Dựng sẵn và được dựng lại mỗi khi trang quản trị thêm, sửa, xóa bài (xem api/quan-tri/ban-ghi).
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (
    path: string,
    priority: number,
    changeFrequency: "daily" | "weekly" | "monthly",
    lastModified?: string,
  ) => ({
    url: siteUrl + path,
    priority,
    changeFrequency,
    ...(lastModified ? { lastModified } : {}),
  });
  // SQLite ghi giờ UTC dạng "2026-12-24 04:20:11".
  const when = (t: string | null) =>
    t ? t.replace(" ", "T") + "Z" : undefined;
  return [
    page("/", 1, "daily"),
    page("/gioi-thieu/", 0.6, "monthly"),
    page("/chuong-trinh-hoc/", 0.9, "weekly"),
    ...levels.flatMap((l) => [
      page("/chuong-trinh-hoc/" + l.slug + "/", 0.8, "weekly"),
      ...l.grades.map((g) => page(gradeUrl(g), 0.8, "weekly")),
    ]),
    page("/giao-vien/", 0.7, "weekly"),
    ...stamps("teachers").map((t) =>
      page("/giao-vien/" + t.slug + "/", 0.5, "monthly", when(t.updated)),
    ),
    page("/thu-vien/", 0.9, "daily"),
    ...levels.map((l) => page("/thu-vien/" + l.slug + "/", 0.7, "daily")),
    ...stamps("library").map((p) =>
      page(
        "/thu-vien/" + p.facet + "/" + p.slug + "/",
        0.6,
        "monthly",
        when(p.updated),
      ),
    ),
    page("/tin-tuc/", 0.8, "daily"),
    ...newsCategories.map((c) =>
      page("/tin-tuc/" + c.slug + "/", 0.6, "daily"),
    ),
    ...stamps("posts").map((p) =>
      page(
        "/tin-tuc/" + p.facet + "/" + p.slug + "/",
        0.6,
        "monthly",
        when(p.updated),
      ),
    ),
    page("/app-hoc-tap/", 0.5, "monthly"),
    page("/dang-ky-test/", 0.7, "weekly"),
    page("/lien-he/", 0.6, "monthly"),
    page("/chinh-sach-bao-mat/", 0.2, "monthly"),
  ];
}
