import Link from "next/link";
import { ClipboardCheck, GraduationCap, MonitorPlay } from "lucide-react";
import { courses, teachers, posts, site } from "@/lib/content";
import { Register } from "./Frame";
export function Intro({ title, desc }: { title: string; desc?: string }) {
  return (
    <section className="intro">
      <div className="wrap">
        <p className="crumb">
          <Link href="/">Trang chủ</Link>
          <span>/</span>
          {title}
        </p>
        <h1>{title}</h1>
        {desc && <p className="intro-desc">{desc}</p>}
      </div>
    </section>
  );
}
export function SectionHead({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="section-head">
      <h2>{title}</h2>
      {sub && <p>{sub}</p>}
    </div>
  );
}
export function Sample({ children }: { children: string }) {
  return site.demo ? <p className="sample">{children}</p> : null;
}
export function CourseGrid() {
  return (
    <div className="course-grid">
      {courses.map((course) => (
        <Link
          className="course"
          href={"/khoa-hoc/" + course.slug + "/"}
          style={{ backgroundColor: course.bg }}
          key={course.slug}
        >
          <img
            src={"/images/object-" + course.icon + ".webp"}
            width={150}
            height={150}
            alt=""
          />
          <h3>{course.title}</h3>
          <p style={{ color: course.tone }}>{course.range}</p>
        </Link>
      ))}
    </div>
  );
}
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
            Lộ trình theo khối lớp và mục tiêu
          </span>
          <span>
            <MonitorPlay />
            Học tại trung tâm hoặc trực tuyến
          </span>
          <span>
            <ClipboardCheck />
            Luyện tập theo chuyên đề, có lời giải
          </span>
        </div>
        <Link className="btn outline-btn" href="/gioi-thieu/">
          Tìm hiểu INFIMATH
        </Link>
      </div>
    </div>
  );
}
export function Teachers({ details = false }: { details?: boolean }) {
  return (
    <div id="giao-vien" className="wrap section">
      <SectionHead title="Đội ngũ giáo viên" />
      <div className="faculty">
        {teachers.map((p, i) => (
          <div key={p.name}>
            <img
              width="620"
              height="620"
              loading="lazy"
              alt=""
              src={"/images/teachers/" + (i + 1) + ".webp"}
            />
            <h3>{p.name}</h3>
            <p>{p.subject}</p>
            {details && (
              <p className="mt-3 text-left !leading-relaxed">{p.bio}</p>
            )}
          </div>
        ))}
      </div>
      <Sample>Hình ảnh và hồ sơ giáo viên ở đây là dữ liệu minh họa.</Sample>
      {!details && (
        <div className="center">
          <Link className="btn outline-btn" href="/gioi-thieu/#giao-vien">
            Tìm hiểu về thầy cô
          </Link>
        </div>
      )}
    </div>
  );
}
export function Stories({ all = false }: { all?: boolean }) {
  return (
    <div className="stories">
      {posts.slice(0, all ? posts.length : 3).map((p) => (
        <Link href={"/tin-tuc/" + p.slug + "/"} key={p.slug}>
          <img
            loading="lazy"
            width={618}
            height={412}
            alt=""
            src={"/images/campus/" + p.photo + ".webp"}
          />
          <div className="meta">
            <strong>{p.category}</strong> <span>{p.date}</span>
          </div>
          <h3>{p.title}</h3>
          <p>{p.summary}</p>
        </Link>
      ))}
    </div>
  );
}
export function Banner() {
  return (
    <section className="wrap mb-16">
      <div className="banner">
        <div>
          <h2>Cùng con tìm lớp Toán phù hợp</h2>
          <p>Chia sẻ khối lớp và mục tiêu để thầy cô tư vấn lộ trình học.</p>
        </div>
        <Register />
      </div>
    </section>
  );
}
