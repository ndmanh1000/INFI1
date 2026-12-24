// Giới hạn tần suất theo địa chỉ IP, đếm trong bộ nhớ của tiến trình (mất khi khởi động lại máy chủ).
const buckets = new Map<string, { n: number; until: number }>();

// Đã chạm giới hạn chưa (không tính thêm lần nào).
export function limited(key: string, limit: number) {
  const b = buckets.get(key);
  return Boolean(b && b.until > Date.now() && b.n >= limit);
}
// Tính thêm một lần cho key trong khoảng thời gian windowMs.
export function count(key: string, windowMs: number) {
  const now = Date.now();
  const b = buckets.get(key);
  if (b && b.until > now) b.n++;
  else buckets.set(key, { n: 1, until: now + windowMs });
  if (buckets.size > 20000)
    for (const [k, v] of buckets) if (v.until <= now) buckets.delete(k);
  if (buckets.size > 40000) buckets.clear();
}
export const forget = (key: string) => buckets.delete(key);

const internal = (ip: string) =>
  /^(::1|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|::ffff:(127\.|10\.|192\.168\.)|f[cd])/i.test(
    ip,
  );
// Địa chỉ người gửi. Khi máy chủ đứng sau proxy (nginx, Cloudflare…) thì kết nối đến từ địa chỉ nội bộ
// và địa chỉ thật là mục cuối của X-Forwarded-For do proxy ghi thêm. Các mục phía trước do người gửi
// tự khai nên không tin được.
export function clientIp(
  forwarded: string | string[] | null | undefined,
  socket?: string | null,
) {
  if (socket && !internal(socket)) return socket;
  const list = (
    Array.isArray(forwarded) ? forwarded.join(",") : forwarded || ""
  )
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  return list.at(-1) || socket || "local";
}
