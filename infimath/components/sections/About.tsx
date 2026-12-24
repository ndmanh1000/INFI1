import Link from "next/link";
import { ClipboardCheck, GraduationCap, MonitorPlay } from "lucide-react";

export function About() {
  return (
    <div className="about-grid">
      <div className="about-photo">
        <img
          loading="lazy"
          width="618"
          height="412"
          src="/images/campus/1.webp"
          alt="Giáo viên hướng dẫn hai học sinh giải bài tập"
        />
      </div>
      <div>
        <div className="eyebrow">
          <span className="kicker-line" />
          Về INFIMATH
        </div>
        <h2>Hiểu cách làm, tự tìm lời giải</h2>
        <p>
          Khi học sinh hỏi “Vì sao?”, thầy cô cùng con thử vẽ hình, tìm quy luật
          và kiểm tra dự đoán. Con học cách giải thích từng bước bằng lời của
          mình.
        </p>
        <div className="values">
          <span>
            <GraduationCap />
            Chương trình riêng cho từng lớp, từ lớp 1 đến lớp 12
          </span>
          <span>
            <MonitorPlay />
            Học tại trung tâm hoặc trực tuyến
          </span>
          <span>
            <ClipboardCheck />
            Test năng lực đầu vào để xếp lớp phù hợp
          </span>
        </div>
        <Link className="btn outline-btn" href="/gioi-thieu/">
          Tìm hiểu INFIMATH
        </Link>
      </div>
    </div>
  );
}
