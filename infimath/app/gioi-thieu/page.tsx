import Link from "next/link";
import { Shapes } from "@/components/decor/Shapes";
import { Intro } from "@/components/sections/Intro";
import { Teachers } from "@/components/sections/Teachers";
import { Banner } from "@/components/sections/Banner";
import { SectionHead } from "@/components/sections/SectionHead";
import { BookOpenCheck, MessagesSquare, Route } from "lucide-react";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta({
  title: "Giới thiệu",
  description:
    "INFIMATH là trung tâm Toán học cho học sinh từ lớp 1 đến lớp 12, giúp các con hiểu bản chất, tự tin lập luận và yêu thích môn Toán.",
  path: "/gioi-thieu/",
});
export default function Page() {
  return (
    <>
      <Intro
        photo={1}
        title="Giới thiệu"
        desc="INFIMATH · Tư duy không giới hạn"
      />
      <div className="wrap section about-grid">
        <div>
          <h2>Từ một câu hỏi nhỏ</h2>
          <p>
            “Vì sao khi nhân hai số âm, kết quả lại dương?” Một câu hỏi như vậy
            có thể mở đầu cả tiết Toán. Thầy cô cùng học sinh lập bảng, nhận ra
            quy luật rồi thử giải thích quy luật đó bằng phép tính.
          </p>
          <p>
            Ở INFIMATH, con được khuyến khích nêu dự đoán và chỉ ra điều mình
            chưa chắc chắn. Từ bài toán Tiểu học đến đề thi tốt nghiệp, lớp học
            luôn dành chỗ cho nhiều cách giải.
          </p>
          <p>
            Gia đình có thể chọn học trực tiếp hoặc trực tuyến, luyện tập thêm
            trên App học tập và tham khảo bài viết trong Thư viện kiến thức.
          </p>
        </div>
        <img
          className="rounded-lg"
          width="618"
          height="412"
          src="/images/campus/5.webp"
          alt="Giáo viên hướng dẫn học sinh tìm lời giải bài toán hình học"
        />
      </div>
      <section className="soft decor">
        <Shapes v={2} />
        <div className="wrap section">
          <SectionHead title="Cách INFIMATH dạy và học" />
          <div className="grid md:grid-cols-3 gap-6">
            {[
              [
                Route,
                "Xếp lớp theo năng lực",
                "Học sinh mới làm bài test đầu vào. Kết quả giúp thầy cô xếp lớp và biết con cần bổ sung phần nào trước.",
              ],
              [
                MessagesSquare,
                "Lớp học nhiều trao đổi",
                "Mỗi buổi học có thời gian để con trình bày cách làm, nghe cách của bạn và cùng tìm ra lời giải gọn hơn.",
              ],
              [
                BookOpenCheck,
                "Luyện tập có phản hồi",
                "Bài tập sau buổi học được giao trên App. Thầy cô chấm, nhận xét và gửi báo cáo định kỳ cho phụ huynh.",
              ],
            ].map(([Icon, title, text]) => (
              <div key={title as string} className="info-card">
                <Icon size={30} />
                <h3>{title as string}</h3>
                <p>{text as string}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap section">
        <SectionHead title="Đội ngũ giáo viên" />
        <Teachers limit={4} />
        <div className="center">
          <Link className="btn outline-btn" href="/giao-vien/">
            Tìm hiểu về thầy cô
          </Link>
          <Link className="btn primary" href="/chuong-trinh-hoc/">
            Xem chương trình học
          </Link>
        </div>
      </section>
      <Banner />
    </>
  );
}
