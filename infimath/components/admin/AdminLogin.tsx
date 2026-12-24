"use client";
import { useState, type FormEvent } from "react";
import { LockKeyhole } from "lucide-react";
import { call, json } from "@/components/admin/api";

// Màn hình đăng nhập trang quản trị.
export function AdminLogin({
  configured,
  hosted = false,
}: {
  configured: boolean;
  hosted?: boolean; // đang chạy trên Vercel: mật khẩu đặt trong phần cài đặt của Vercel
}) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const password = String(new FormData(e.currentTarget).get("password"));
      await call("login", json("POST", { password }));
      location.reload();
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  }
  return (
    <main className="adm-login">
      <form onSubmit={submit}>
        <LockKeyhole size={34} />
        <h1>Quản trị INFIMATH</h1>
        {configured ? (
          <>
            <label>
              Mật khẩu
              <input
                name="password"
                type="password"
                autoComplete="current-password"
                autoFocus
                required
              />
            </label>
            {error && <p role="alert">{error}</p>}
            <button className="btn primary" disabled={busy}>
              Đăng nhập
            </button>
          </>
        ) : hosted ? (
          <p>
            Chưa đặt mật khẩu quản trị. Trong Vercel, mở{" "}
            <b>Settings → Environment Variables</b>, thêm biến{" "}
            <code>ADMIN_PASSWORD</code> với giá trị là mật khẩu từ 8 ký tự, rồi
            bấm <b>Redeploy</b>.
          </p>
        ) : (
          <p>
            Chưa đặt mật khẩu quản trị. Thêm dòng{" "}
            <code>ADMIN_PASSWORD=mật-khẩu-từ-8-ký-tự</code> vào tệp{" "}
            <code>.env.local</code> rồi khởi động lại máy chủ.
          </p>
        )}
        <a href="/">← Về website</a>
      </form>
    </main>
  );
}
