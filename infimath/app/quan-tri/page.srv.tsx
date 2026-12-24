import type { Metadata } from "next";
import { AdminApp } from "@/components/admin/AdminApp";
import { AdminLogin } from "@/components/admin/AdminLogin";
import { configured, isAdmin } from "@/lib/admin/auth";
import "./admin.css";

export const metadata: Metadata = {
  title: "Quản trị",
  robots: { index: false, follow: false },
};

// Trang quản trị nội dung. Chưa đăng nhập thì hiện màn hình nhập mật khẩu.
export default async function Page() {
  return (await isAdmin()) ? (
    <AdminApp />
  ) : (
    <AdminLogin configured={configured()} />
  );
}
