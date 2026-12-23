"use client";
import { useState, useRef } from "react";
import Link from "next/link";
import {
  BookOpen,
  CalendarDays,
  MonitorPlay,
  Files,
  GraduationCap,
} from "lucide-react";

const slides = [
  {
    first: "Tư duy Toán học",
    second: "không giới hạn",
    intro:
      "Đồng hành cùng học sinh từ lớp 1 đến lớp 12 xây nền tảng vững chắc, rèn tư duy và tự tin chinh phục các kỳ thi.",
    label: "Khám phá khóa học",
    url: "/khoa-hoc/",
    icon: BookOpen,
  },
  {
    first: "Vững kiến thức",
    second: "tự tin chuyển cấp",
    intro:
      "Ôn thi vào lớp 6 và lớp 10 theo từng chuyên đề. Luyện cách đọc đề, chọn hướng giải và trình bày bài thi rõ ràng.",
    label: "Xem lớp ôn thi",
    url: "/lich-khai-giang/?type=exam",
    icon: GraduationCap,
  },
  {
    first: "Học Toán online",
    second: "ngay tại nhà",
    intro:
      "Trao đổi trực tiếp với giáo viên trong lớp học trực tuyến. Tự luyện sau giờ học với các phiếu bài tập có lời giải.",
    label: "Xem lớp trực tuyến",
    url: "/lich-khai-giang/?mode=online",
    icon: MonitorPlay,
  },
];
function Art({ slide }: { slide: number }) {
  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="hero-orb" />
      <div className="outer-orbit" />
      <svg
        viewBox="0 0 620 550"
        className="sketches"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <g transform="translate(-45 -8) rotate(-11 110 140)" stroke="#009789">
          <path
            d="M-15 228C59 251 110 201 85 188C56 174 54 228 104 205Q139 187 156 132"
            strokeWidth="2"
            strokeDasharray="6 7"
          />
          <g transform="translate(105 105) rotate(-9)" strokeWidth="3">
            <path fill="#fff" d="M0 0 L93 11 L23 53 L26 23Z" />
            <path fill="#9de4d7" d="M26 23 L93 11 L42 33 L23 53Z" />
            <path d="M42 33 L56 54 L93 11Z" fill="#fff" />
          </g>
        </g>
        <g stroke="#ffae27" strokeWidth="6">
          <path d="M246 75l-7 -22m23 20 8 -25m9 32 19 -14" />
        </g>
        <g
          transform="translate(577 251) rotate(12)"
          stroke="#0ba18c"
          strokeWidth="3.1"
        >
          <path d="m0 0 46 34 -49 11Z M-2 36l11 -2 2 9" />
          <path strokeDasharray="4 5" strokeWidth="1.7" d="M0 0 11 43" />
        </g>
        <path d="M82 289l4 15 14 4-14 4-4 15-5-15-14-4 14-4Z" fill="#ffb319" />
        <path d="M564 91l5 14 15 5-15 4-5 15-5-15-15-4 15-5Z" fill="#019b83" />
        <g
          transform="translate(585 359) rotate(16)"
          stroke="#FFF"
          strokeWidth="4"
        >
          <path d="M-10 0h20 M0 -10v20" />
        </g>
      </svg>
      {slide === 0 ? (
        <img
          className="students"
          alt=""
          src="/images/students.webp"
          fetchPriority="high"
          width="1402"
          height="1122"
        />
      ) : (
        <div className="hero-photo">
          <img
            alt=""
            src={"/images/campus/" + (slide === 1 ? 3 : 2) + ".webp"}
          />
        </div>
      )}
      <div className="formula f-one">π</div>
      <div className="formula f-two">x²</div>
      <div className="math-note">a² + b² = c²</div>
      <span className="bubble little" />
      <span className="bubble big" />
    </div>
  );
}
export default function Hero() {
  const [slide, set] = useState(0);
  const start = useRef(0);
  const now = slides[slide];
  return (
    <section
      aria-label="Giới thiệu chương trình học"
      aria-roledescription="trình chiếu"
      className="hero"
      onTouchStart={(e) => (start.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const d = e.changedTouches[0].clientX - start.current;
        if (Math.abs(d) > 69) set((slide + (d < 0 ? 1 : 2)) % 3);
      }}
    >
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="kicker-line" />
            Trung tâm Toán học INFIMATH
          </div>
          <div key={slide} aria-live="polite" className="slide-copy">
            <h1>
              {now.first}
              <br />
              <span>
                {now.second}
                <svg className="swoop" viewBox="0 0 300 20" fill="none">
                  <path
                    d="M4 15 Q125 -4 292 11 Q295 12 290 13 Q153 6 21 19 Q5 20 4 15Z"
                    fill="#ffae21"
                  />
                </svg>
              </span>
            </h1>
            <p>{now.intro}</p>
            <div className="actions">
              <Link className="btn primary" href={now.url}>
                <now.icon size={20} />
                {now.label}
              </Link>
              <Link
                className="btn outline-btn"
                href={slide === 2 ? "/thu-vien/" : "/lich-khai-giang/"}
              >
                {slide === 2 ? <Files size={19} /> : <CalendarDays size={19} />}
                {slide === 2 ? "Tài liệu" : "Lịch khai giảng"}
              </Link>
            </div>
          </div>
          <div className="slide-dots" aria-label="Chọn nội dung">
            {slides.map((s, i) => (
              <button
                key={i}
                onClick={() => set(i)}
                aria-label={s.first + " " + s.second}
                aria-pressed={slide === i}
              >
                <i />
              </button>
            ))}
          </div>
        </div>
        <Art slide={slide} />
      </div>
    </section>
  );
}
