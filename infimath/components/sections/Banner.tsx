import { Register } from "@/components/layout/RegisterButton";

// Dải kêu gọi đăng ký tư vấn ở cuối trang.
export function Banner() {
  return (
    <section className="wrap mb-16">
      <div className="banner">
        <svg className="banner-art" viewBox="0 0 400 200" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="330" cy="40" r="70" />
            <circle cx="330" cy="40" r="110" />
            <circle cx="330" cy="40" r="150" />
            <path d="M20 170q20-30 40 0t40 0 40 0" strokeLinecap="round" />
          </g>
        </svg>
        <div>
          <h2>Cùng con tìm lớp Toán phù hợp</h2>
          <p>Chia sẻ khối lớp và mục tiêu để thầy cô tư vấn lộ trình học.</p>
        </div>
        <Register />
      </div>
    </section>
  );
}
