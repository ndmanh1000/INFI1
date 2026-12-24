// Gọi API quản trị. Lỗi trả về dạng Error với lời nhắn tiếng Việt từ máy chủ.
export async function call<T>(path: string, init?: RequestInit): Promise<T> {
  // path có thể kèm tham số, ví dụ "ban-ghi/?kind=posts&page=2".
  const url = path.includes("?") ? path.replace(/&_=$/, "") : path + "/";
  const res = await fetch("/api/quan-tri/" + url, init);
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && path !== "login") {
    // Phiên đăng nhập hết hạn: tải lại để hiện màn hình đăng nhập.
    location.reload();
  }
  if (!res.ok)
    throw new Error(data.error || "Có lỗi xảy ra, vui lòng thử lại.");
  return data as T;
}
export const json = (method: string, body: unknown): RequestInit => ({
  method,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});
export async function upload(file: File) {
  const form = new FormData();
  form.append("file", file);
  return call<{ url: string; name: string }>("upload", {
    method: "POST",
    body: form,
  });
}
