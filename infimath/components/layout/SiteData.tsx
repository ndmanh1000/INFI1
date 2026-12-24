"use client";
import { createContext, useContext, type ReactNode } from "react";
import type { Content, Schedule } from "@/lib/content";

// Phần nội dung mà các component chạy trên trình duyệt cần dùng.
// Layout gốc đọc từ kho nội dung rồi truyền xuống qua đây.
export type SiteData = Pick<Content, "site" | "banners" | "testSessions"> & {
  schedules: Schedule[];
};

const SiteDataContext = createContext<SiteData | null>(null);

export function SiteDataProvider({
  data,
  children,
}: {
  data: SiteData;
  children: ReactNode;
}) {
  return <SiteDataContext value={data}>{children}</SiteDataContext>;
}

export function useSiteData() {
  const data = useContext(SiteDataContext);
  if (!data) throw new Error("Thiếu SiteDataProvider");
  return data;
}
