import Link from "next/link";
import { Intro } from "@/components/sections/Intro";
import { LevelGrid } from "@/components/sections/LevelGrid";
import { Banner } from "@/components/sections/Banner";
import { getContent } from "@/lib/store";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta({
  title: "Chương trình học",
  description:
    "Chương trình Toán từ lớp 1 đến lớp 12 tại INFIMATH. Chọn lớp của con để xem nội dung từng học kỳ, lịch học và giáo viên đứng lớp.",
  path: "/chuong-trinh-hoc/",
});
export default async function Page() {
  const { site } = await getContent();
  return (
    <>
      <Intro
        photo={6}
        title="Chương trình học"
        desc={
          "Chương trình Toán từ lớp 1 đến lớp 12, năm học " +
          site.schoolYear +
          ". Chọn lớp của con để xem nội dung và lịch học."
        }
      />
      <section className="wrap section">
        <LevelGrid />
        <div className="faq">
          <h2>Phụ huynh thường hỏi</h2>
          {[
            [
              "Con mới đăng ký thì vào lớp nào?",
              "Học sinh mới làm bài test năng lực đầu vào. Dựa trên kết quả, thầy cô xếp con vào lớp phù hợp với khối đang học và gợi ý phần kiến thức cần bổ sung.",
            ],
            [
              "Lịch học trong năm được sắp xếp thế nào?",
              "Mỗi lớp học hai buổi mỗi tuần theo khung giờ cố định trong suốt học kỳ I và học kỳ II. Trang của từng lớp có nội dung từng học kỳ, ngày học, giờ học và hình thức học.",
            ],
            [
              "Con có thể tự luyện thêm ở nhà không?",
              "Có. Con làm bài trên App học tập sau mỗi buổi, và có thể đọc thêm bài viết, tải tài liệu trong Thư viện kiến thức.",
            ],
          ].map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
        <div className="center">
          <Link className="btn primary" href="/dang-ky-test/">
            Đăng ký test năng lực
          </Link>
          <Link className="btn outline-btn" href="/giao-vien/">
            Đội ngũ giáo viên
          </Link>
        </div>
      </section>
      <Banner />
    </>
  );
}
