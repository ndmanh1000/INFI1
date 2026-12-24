"use client";
import { useSiteData } from "@/components/layout/SiteData";

// Chú thích dữ liệu mẫu, tự ẩn khi site.demo là false.
export function Sample({ children }: { children: string }) {
  const { site } = useSiteData();
  return site.demo ? <p className="sample">{children}</p> : null;
}
