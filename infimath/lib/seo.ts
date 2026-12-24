// Thẻ meta cho công cụ tìm kiếm và mạng xã hội: tiêu đề, mô tả, đường dẫn chuẩn (canonical), ảnh chia sẻ.
import type { Metadata } from "next";

// Tên miền chính thức của website, đặt trong biến SITE_URL trước khi build (ví dụ https://infimath.vn).
export const siteUrl = (
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
    : "http://localhost:3000")
).replace(/\/+$/, "");
export const abs = (path: string) =>
  /^https?:\/\//.test(path) ? path : siteUrl + path;

export const SITE_NAME = "INFIMATH";
export const DEFAULT_DESC =
  "Trung tâm Toán học INFIMATH. Khám phá lớp học từ Tiểu học đến THPT, lịch khai giảng và bộ tài liệu Toán có lời giải.";
const DEFAULT_IMAGE = { url: "/og.jpg", width: 1200, height: 630 };

// Ảnh hiện khi chia sẻ link. Ảnh tải lên có bản JPG 1200px riêng vì một số ứng dụng chat không đọc WebP.
export const shareImage = (photo?: string) =>
  photo && /^\/tep\/[a-z0-9-]+\.webp$/.test(photo)
    ? { url: photo + "?og=1" }
    : DEFAULT_IMAGE;

// Cắt mô tả về độ dài công cụ tìm kiếm thường hiển thị, không cắt giữa chữ.
export function clip(text: string, max = 160) {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  return (
    t.slice(0, t.lastIndexOf(" ", max - 1)).replace(/[,;:.–-]+$/, "") + "…"
  );
}

// "25/12/2026" → "2026-12-25"
export const isoDate = (date: string) => {
  const [d, m, y] = date.split("/");
  return y && m && d ? `${y}-${m.padStart(2, "0")}-${d.padStart(2, "0")}` : "";
};

export function pageMeta({
  title,
  description,
  path,
  photo,
  article,
  index = true,
}: {
  title?: string; // bỏ trống ở trang chủ để dùng tiêu đề mặc định
  description: string;
  path: string;
  photo?: string;
  article?: { published: string }; // ngày đăng dạng dd/mm/yyyy
  index?: boolean;
}): Metadata {
  const desc = clip(description);
  const image = shareImage(photo);
  const full = title ? title + " | " + SITE_NAME : undefined;
  return {
    ...(title ? { title } : {}),
    description: desc,
    alternates: { canonical: path },
    ...(index ? {} : { robots: { index: false, follow: true } }),
    openGraph: {
      ...(full ? { title: full } : {}),
      description: desc,
      url: path,
      siteName: SITE_NAME,
      locale: "vi_VN",
      images: [image],
      ...(article
        ? {
            type: "article" as const,
            publishedTime: isoDate(article.published) || undefined,
          }
        : { type: "website" as const }),
    },
    twitter: {
      card: "summary_large_image",
      ...(full ? { title: full } : {}),
      description: desc,
      images: [image.url],
    },
  };
}

// Đường dẫn dạng breadcrumb cho dữ liệu có cấu trúc: [tên, đường dẫn][]
export const breadcrumbLd = (trail: string[][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail.map(([name, url], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: abs(url),
  })),
});
