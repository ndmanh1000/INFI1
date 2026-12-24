import type { Metadata } from "next";
import { AdminApp } from "@/components/admin/AdminApp";
import { AdminLogin } from "@/components/admin/AdminLogin";
import { configured, isAdmin } from "@/lib/admin/auth";
import { ephemeral } from "@/lib/data-dir";
import "./admin.css";

// Luôn dựng theo từng lượt truy cập. Nếu không, khi build mà chưa có ADMIN_PASSWORD thì trang bị dựng sẵn
// thành màn hình "chưa đặt mật khẩu" và giữ nguyên như vậy cả sau khi đã đặt.
export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Quản trị",
  robots: { index: false, follow: false },
};

// Trang quản trị nội dung. Chưa đăng nhập thì hiện màn hình nhập mật khẩu.
export default async function Page() {
  return (await isAdmin()) ? (
    <AdminApp ephemeral={ephemeral()} />
  ) : (
    <AdminLogin configured={configured()} hosted={ephemeral()} />
  );
}
