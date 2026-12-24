// Đăng nhập trang quản trị bằng một mật khẩu đặt trong biến môi trường ADMIN_PASSWORD.
// Phiên đăng nhập là cookie có chữ ký HMAC, không lưu gì trên máy chủ.
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { clientIp, count, forget, limited } from "../rate";

const COOKIE = "infimath_admin";
const HOURS = 12;
const password = () => process.env.ADMIN_PASSWORD || "";
export const configured = () => password().length >= 8;

const digest = (s: string) => createHash("sha256").update(s).digest();
const sign = (exp: string) =>
  createHmac("sha256", digest("session:" + password()))
    .update(exp)
    .digest("hex");
const same = (a: string, b: string) => timingSafeEqual(digest(a), digest(b));

export const checkPassword = (input: string) =>
  configured() && same(input, password());

export async function signIn() {
  const exp = String(Date.now() + HOURS * 3600_000);
  (await cookies()).set(COOKIE, exp + "." + sign(exp), {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: HOURS * 3600,
  });
}
export async function signOut() {
  (await cookies()).delete(COOKIE);
}
export async function isAdmin() {
  if (!configured()) return false;
  const [exp, sig] = ((await cookies()).get(COOKIE)?.value || "").split(".");
  return Boolean(
    exp && sig && Number(exp) > Date.now() && same(sig, sign(exp)),
  );
}

// Chỉ nhận yêu cầu ghi gửi từ chính website này.
export function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
  try {
    return Boolean(origin && host && new URL(origin).host === host);
  } catch {
    return false;
  }
}

// Chặn dò mật khẩu: sau 5 lần sai, một địa chỉ phải chờ 10 phút.
// Header X-Forwarded-For có thể bị người gửi tự khai để đổi "địa chỉ" liên tục, nên còn một
// giới hạn chung cho cả website: quá 100 lần sai trong 10 phút thì tạm khóa đăng nhập với mọi người.
const WINDOW = 10 * 60_000;
export function throttle(req: Request) {
  const key = "login:" + clientIp(req.headers.get("x-forwarded-for"));
  return {
    locked: limited(key, 5) || limited("login:*", 100),
    fail() {
      count(key, WINDOW);
      count("login:*", WINDOW);
    },
    ok: () => forget(key),
  };
}

// Dùng ở đầu mỗi route quản trị. Trả về Response lỗi, hoặc null nếu được phép.
export async function guard(req: Request) {
  if (!(await isAdmin()))
    return Response.json({ error: "Chưa đăng nhập." }, { status: 401 });
  if (req.method !== "GET" && !sameOrigin(req))
    return Response.json({ error: "Yêu cầu không hợp lệ." }, { status: 403 });
  return null;
}
