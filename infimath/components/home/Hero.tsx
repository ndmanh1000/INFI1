"use client";
import { useState, useRef } from "react";
import Link from "next/link";
import {
  ClipboardCheck,
  GraduationCap,
  Files,
  Smartphone,
  BookOpen,
} from "lucide-react";
import { useSiteData } from "@/components/layout/SiteData";
import { Wave } from "@/components/decor/Wave";
import { HeroArt } from "@/components/home/HeroArt";

const icons = [BookOpen, ClipboardCheck, Smartphone];
const icons2 = [ClipboardCheck, GraduationCap, Files];
export default function Hero() {
  const { banners } = useSiteData();
  const [slide, set] = useState(0);
  const start = useRef(0);
  const now = banners[slide];
  const Icon = icons[slide] ?? BookOpen;
  const Icon2 = icons2[slide] ?? Files;
  return (
    <section
      aria-label="Giới thiệu chương trình học"
      aria-roledescription="trình chiếu"
      className="hero"
      onTouchStart={(e) => (start.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const d = e.changedTouches[0].clientX - start.current;
        if (Math.abs(d) > 69)
          set((slide + (d < 0 ? 1 : banners.length - 1)) % banners.length);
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
                    fill="#ffb52d"
                  />
                </svg>
              </span>
            </h1>
            <p>{now.intro}</p>
            <div className="actions">
              <Link className="btn primary" href={now.url}>
                <Icon size={20} />
                {now.label}
              </Link>
              <Link className="btn outline-btn" href={now.url2}>
                <Icon2 size={19} />
                {now.label2}
              </Link>
            </div>
          </div>
          <div className="slide-dots" aria-label="Chọn nội dung">
            {banners.map((s, i) => (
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
        <HeroArt slide={slide} media={now.media} />
      </div>
      <Wave className="hero-wave" />
    </section>
  );
}
