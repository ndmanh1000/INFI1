import Link from "next/link";
import { Intro, CourseGrid, Banner } from "@/components/Blocks";
export const metadata = { title: "Khóa học" };
export default function Page() {
  return (
    <>
      <Intro
        title="Khóa học"
        desc="Chọn chương trình theo lớp của con hoặc kỳ thi sắp tới."
      />
      <section className="wrap section">
        <CourseGrid />
        <div className="center">
          <Link className="btn primary" href="/lich-khai-giang/">
            Tìm lớp theo lịch học
          </Link>
          <Link
            className="btn outline-btn"
            href="/lich-khai-giang/?mode=online"
          >
            Lớp học trực tuyến
          </Link>
        </div>
        <div className="faq">
          <h2>Phụ huynh thường hỏi</h2>
          {[
            [
              "Con nên học theo khối hay theo kỳ thi?",
              "Nếu con cần củng cố kiến thức đang học ở trường, hãy bắt đầu với chương trình theo khối. Khi con đã có nền tảng và đặt mục tiêu thi vào lớp 6 hoặc lớp 10, gia đình có thể tham khảo lớp luyện thi.",
            ],
            [
              "Làm sao tìm lớp phù hợp với lịch của con?",
              "Trong Lịch khai giảng, chọn khối lớp và hình thức học để đối chiếu ngày học, giờ học. Bấm Đăng ký ở lớp phù hợp để giữ nguyên lựa chọn trong biểu mẫu.",
            ],
            [
              "Có thể tự luyện trước khi đăng ký không?",
              "Có. Thư viện có các phiếu bài tập miễn phí, kèm hướng dẫn giải ở trang thứ hai. Con có thể đọc trên trình duyệt hoặc tải về để in.",
            ],
          ].map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <Banner />
    </>
  );
}
