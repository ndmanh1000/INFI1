"use client";
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  CalendarDays,
  Clock,
  FileText,
  Download,
  Trophy,
  School,
  MonitorPlay,
} from "lucide-react";
import { courses, schedules, formats, honors, sheets } from "@/lib/content";
import { Register } from "./Frame";
import { Sample } from "./Blocks";

export function Schedule({ slug = "" }: { slug?: string }) {
  const [grade, choose] = useState("");
  const [mode, setMode] = useState("");
  const [type, setType] = useState(slug);
  const [count, more] = useState(6);
  const params = useSearchParams();
  useEffect(() => {
    if (slug) return;
    const q = params;
    setMode(q?.get("mode") === "online" ? formats[1] : "");
    setType(q?.get("type") === "exam" ? "exam" : "");
    choose("");
    more(6);
  }, [slug, params]);
  const list =
    type === "exam"
      ? courses.filter((c) => c.slug.includes("luyen-thi"))
      : courses.filter((c) => !type || c.slug === type);
  const grades = [...new Set(list.flatMap((c) => c.grades))].sort(
    (a, b) => a - b,
  );
  const rows = schedules
    .filter(
      (s) =>
        (!grade || s.grade === Number(grade)) &&
        list.some((c) => c.slug === s.slug) &&
        (!mode || mode === s.mode),
    )
    .sort((a, b) => a.start.localeCompare(b.start) || a.grade - b.grade);
  return (
    <div>
      <div className="filters">
        {!slug && (
          <label>
            Chương trình
            <select
              value={type}
              onChange={(e) => {
                setType(e.target.value);
                choose("");
                more(6);
              }}
            >
              <option value="">Tất cả chương trình</option>
              <option value="exam">Ôn thi chuyển cấp</option>
              {courses.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.title}
                </option>
              ))}
            </select>
          </label>
        )}
        <label>
          Khối lớp
          <select
            value={grade}
            onChange={(e) => {
              choose(e.target.value);
              more(6);
            }}
          >
            <option value="">Tất cả khối lớp</option>
            {grades.map((g) => (
              <option key={g} value={g}>
                Lớp {g}
              </option>
            ))}
          </select>
        </label>
        <label>
          Hình thức
          <select
            value={mode}
            onChange={(e) => {
              setMode(e.target.value);
              more(6);
            }}
          >
            <option value="">Tất cả hình thức</option>
            {formats.map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="flex gap-4 justify-between mb-4">
        <strong aria-live="polite">{rows.length} lớp phù hợp</strong>
        <button
          className="text-link"
          onClick={() => {
            setType(slug);
            choose("");
            setMode("");
            more(6);
          }}
        >
          Xóa bộ lọc
        </button>
      </div>
      {rows.slice(0, count).map((s) => (
        <div className="class-row" key={s.code}>
          <div>
            <Link
              className="font-bold hover:text-teal-700"
              href={"/khoa-hoc/" + s.slug + "/"}
            >
              {courses.find((c) => c.slug === s.slug)?.title}
            </Link>
            <p>
              Lớp {s.grade} · {s.code}
            </p>
          </div>
          <div>
            <strong>{s.days}</strong>
            <p>
              <Clock />
              {s.time}
            </p>
          </div>
          <div>
            <strong>
              {s.mode === formats[0] ? <School /> : <MonitorPlay />}
              {s.mode}
            </strong>
            <p>
              <CalendarDays />
              {s.start}
            </p>
          </div>
          <Register code={s.code} className="btn outline-btn">
            Đăng ký
          </Register>
        </div>
      ))}
      {rows.length > count && (
        <div className="center">
          <button className="text-link" onClick={() => more(count + 6)}>
            Xem thêm lớp
          </button>
        </div>
      )}
      <Sample>Lịch học và ngày khai giảng minh họa.</Sample>
    </div>
  );
}
export function Library() {
  const [term, change] = useState("");
  const normalize = (s: string) =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replaceAll("đ", "d")
      .trim();
  const groups = sheets.filter((p) =>
    normalize(p.title + " lớp " + p.grade).includes(normalize(term)),
  );
  return (
    <>
      <label className="block max-w-lg mb-9">
        Tìm theo chủ đề hoặc khối lớp
        <input
          type="search"
          placeholder="Ví dụ, phân số, lớp 4…"
          value={term}
          onChange={(e) => change(e.target.value)}
        />
      </label>
      {groups.length === 0 && (
        <p role="status">
          Chưa tìm được tài liệu.{" "}
          <button className="text-link" onClick={() => change("")}>
            Xem tất cả
          </button>
        </p>
      )}
      <div className="grid md:grid-cols-2 gap-5">
        {groups.map((x) => (
          <div className="sheet" key={x.href}>
            <FileText className="text-teal-700" size={32} />
            <p className="my-3">Toán lớp {x.grade} · PDF · 2 trang</p>
            <h3>{x.title}</h3>
            <div className="flex gap-6 items-center mt-7">
              <a
                className="btn outline-btn"
                target="_blank"
                rel="noopener"
                href={x.href}
              >
                Đọc PDF
              </a>
              <a
                href={x.href}
                download={"Infimath-Toan-" + x.grade + ".pdf"}
                className="text-link flex items-center gap-2"
              >
                <Download size={18} />
                Tải về
              </a>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
export function Honors() {
  const [year, set] = useState("2026");
  return (
    <>
      <div className="center !mt-0">
        {["2026", "2025"].map((y) => (
          <button
            key={y}
            className={year === y ? "btn primary" : "btn outline-btn"}
            aria-pressed={y === year}
            onClick={() => set(y)}
          >
            Năm {y}
          </button>
        ))}
      </div>
      <div className="grid mt-9 md:grid-cols-3 gap-5">
        {honors
          .filter((h) => h.year === year)
          .map((h) => (
            <div
              key={h.name}
              className="rounded-3xl text-center p-8 bg-amber-50"
            >
              <Trophy className="text-amber-600 mx-auto mb-5" size={40} />
              <h3>{h.name}</h3>
              <p className="my-3">{h.grade}</p>
              <strong className="text-teal-800">{h.prize}</strong>
              <p className="mt-2">{h.event}</p>
            </div>
          ))}
      </div>
      <Sample>
        Tên học sinh và thành tích là dữ liệu minh họa cho bố cục bảng vàng.
      </Sample>
    </>
  );
}
