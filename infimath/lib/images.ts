// Ảnh tải lên từ trang quản trị có thêm các bản thu nhỏ (/tep/<tên>.webp?w=480).
// Trình duyệt tự chọn bản vừa với khung hiển thị nên danh sách và màn hình nhỏ tải nhẹ hơn.
export const WIDTHS = [480, 960];

// Chiều rộng khung ảnh ở từng bố cục, dùng cho thuộc tính sizes.
export const SIZES = {
  card: "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px",
  person: "(max-width: 1024px) 50vw, 320px",
  article: "(max-width: 800px) 100vw, 760px",
  profile: "(max-width: 768px) 100vw, 620px",
  hero: "(max-width: 900px) 90vw, 700px",
};

// Trả về srcSet và sizes cho thẻ img. Ảnh không phải ảnh tải lên thì để nguyên.
export function responsive(url: string, sizes: string) {
  if (!/^\/tep\/[a-z0-9-]+\.webp$/.test(url)) return {};
  return {
    srcSet:
      WIDTHS.map((w) => `${url}?w=${w} ${w}w`).join(", ") + `, ${url} 1920w`,
    sizes,
  };
}
