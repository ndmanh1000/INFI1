import type { Metadata } from "next";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/500.css";
import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/be-vietnam-pro/700.css";
import "@fontsource/be-vietnam-pro/800.css";
import "./globals.css";
import Frame from "@/components/Frame";

export const metadata: Metadata = {
  title: {
    default: "INFIMATH – Tư duy không giới hạn",
    template: "%s | INFIMATH",
  },
  description:
    "Trung tâm Toán học INFIMATH. Khám phá lớp học từ Tiểu học đến THPT, lịch khai giảng và bộ tài liệu Toán có lời giải.",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body>
        <Frame>{children}</Frame>
      </body>
    </html>
  );
}
