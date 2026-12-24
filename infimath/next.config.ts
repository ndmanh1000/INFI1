import type { NextConfig } from "next";

const preview = process.env.STATIC_PREVIEW === "1";
// Chuyển hướng các đường dẫn của cấu trúc website cũ sang trang tương ứng.
const moved = [
  ["/khoa-hoc", "/chuong-trinh-hoc/"],
  ["/khoa-hoc/toan-tieu-hoc", "/chuong-trinh-hoc/tieu-hoc/"],
  ["/khoa-hoc/luyen-thi-vao-6", "/chuong-trinh-hoc/tieu-hoc/lop-5/"],
  ["/khoa-hoc/toan-thcs", "/chuong-trinh-hoc/thcs/"],
  ["/khoa-hoc/luyen-thi-vao-10", "/chuong-trinh-hoc/thcs/lop-9/"],
  ["/khoa-hoc/toan-thpt", "/chuong-trinh-hoc/thpt/"],
  ["/lich-khai-giang", "/chuong-trinh-hoc/"],
  ["/bang-vang", "/"],
  ["/tin-tuc/lich-khai-giang", "/tin-tuc/tin-infimath/lich-khai-giang/"],
  ["/tin-tuc/hoc-toan-online", "/tin-tuc/tin-giao-duc/hoc-toan-online/"],
  ["/tin-tuc/on-thi-vao-10", "/thu-vien/thcs/on-thi-vao-10/"],
  ["/tin-tuc/so-do-doan-thang", "/thu-vien/tieu-hoc/so-do-doan-thang/"],
];
// Header bảo vệ gửi kèm mọi trang.
const dev = process.env.NODE_ENV !== "production";
// Chính sách nội dung (CSP): trang chỉ được tải mã, ảnh, phông từ chính website; khung nhúng chỉ nhận
// Google Maps và Google Drive; không trang nào khác được nhúng website này vào khung của họ.
// 'unsafe-inline' cần cho các đoạn mã Next.js chèn sẵn vào trang tĩnh.
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'" + (dev ? " 'unsafe-eval'" : ""),
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "media-src 'self' blob:",
  "connect-src 'self'" + (dev ? " ws: wss:" : ""),
  "worker-src 'self' blob:",
  "frame-src https://www.google.com https://maps.google.com https://drive.google.com https://docs.google.com",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");
const secure = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  // Trình duyệt chỉ áp dụng khi website chạy HTTPS: luôn dùng HTTPS trong một năm tới.
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
];
const hidden = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];
const config: NextConfig = {
  ...(preview
    ? { output: "export" as const }
    : {
        redirects: async () =>
          moved.map(([source, destination]) => ({
            source,
            destination,
            permanent: true,
          })),
        // Hộp thoại xem tài liệu đọc tệp PDF qua đường dẫn không có đuôi .pdf,
        // để các trình tăng tốc tải (IDM…) không chặn lại và bật cửa sổ tải về.
        headers: async () => [
          { source: "/:path*", headers: secure },
          // Tệp PDF mở thẳng trong trình duyệt dùng trình xem riêng của trình duyệt, nên không gắn CSP.
          {
            source: "/((?!tep/|tai-lieu/|xem-tai-lieu/).*)",
            headers: [{ key: "Content-Security-Policy", value: csp }],
          },
          { source: "/api/:path*", headers: hidden },
          { source: "/quan-tri/:path*", headers: hidden },
          { source: "/tra-cuu/:path*", headers: hidden },
        ],
        rewrites: async () => [
          {
            source: "/xem-tai-lieu/:name/",
            destination: "/tai-lieu/:name.pdf",
          },
        ],
      }),
  // Bản xem thử tĩnh (STATIC_PREVIEW=1) không có máy chủ nên phải bỏ các API và trang quản trị:
  // - API là các tệp route.ts và pages/api/*.ts: bản tĩnh chỉ nhận đuôi .tsx nên tự bỏ qua chúng.
  //   Vì vậy robots và sitemap (cần có ở cả hai bản) mang đuôi .tsx.
  // - Trang quản trị là page.srv.tsx, chỉ được nhận ở bản đầy đủ.
  // Tệp route phải giữ đúng tên route.ts: Vercel cần tệp manifest mà Next.js chỉ sinh cho tên chuẩn này.
  // "js" giữ lại cho các trang lỗi có sẵn của Next.js.
  pageExtensions: preview ? ["tsx", "js"] : ["srv.tsx", "tsx", "ts"],
  env: { NEXT_PUBLIC_STATIC_PREVIEW: preview ? "1" : "0" },
  images: { unoptimized: true },
  trailingSlash: true,
  poweredByHeader: false,
  devIndicators: false,
  experimental: { cpus: 3 },
};
export default config;
