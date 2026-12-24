import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

export const dynamic = "force-static";
// Trang quản trị, API và trang tra cứu mã không cần xuất hiện trên công cụ tìm kiếm.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/quan-tri/", "/api/", "/tra-cuu/"],
    },
    sitemap: siteUrl + "/sitemap.xml",
    host: siteUrl,
  };
}
