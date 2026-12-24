import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbLd } from "@/lib/seo";

// Phần ảnh được giữ lại khi cắt thành dải ngang, theo từng ảnh trong campus.
const focus: Record<number, string> = {
  1: "center 22%",
  2: "center 30%",
  3: "center 30%",
  4: "center 24%",
  5: "center 12%",
  6: "center 30%",
};
export function Intro({
  title,
  desc,
  trail = [],
  photo,
}: {
  title: string;
  desc?: string;
  trail?: string[][];
  // Số thứ tự ảnh nền trong public/images/campus (1–6). Bỏ trống thì chỉ có nền màu.
  photo?: number;
}) {
  return (
    <section className={photo ? "intro has-photo" : "intro"}>
      {photo && (
        <img
          className="intro-bg"
          src={"/images/campus/" + photo + ".webp"}
          alt=""
          aria-hidden="true"
          style={{ objectPosition: focus[photo] }}
        />
      )}
      {trail.length > 0 && (
        <JsonLd data={breadcrumbLd([["Trang chủ", "/"], ...trail])} />
      )}
      <div className="wrap">
        <p className="crumb">
          <Link href="/">Trang chủ</Link>
          {trail.map(([label, url]) => (
            <span key={url} className="contents">
              <span>/</span>
              <Link href={url}>{label}</Link>
            </span>
          ))}
          <span>/</span>
          {title}
        </p>
        <h1>{title}</h1>
        {desc && <p className="intro-desc">{desc}</p>}
      </div>
    </section>
  );
}
