import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { Intro } from "@/components/sections/Intro";
import { Banner } from "@/components/sections/Banner";
import { ClassList } from "@/components/sections/ClassList";
import { SectionHead } from "@/components/sections/SectionHead";
import { gradeUrl, levels } from "@/lib/content";
import { find as record, list } from "@/lib/records";
import { getContent } from "@/lib/store";
import { pageMeta } from "@/lib/seo";
type Props = { params: Promise<{ level: string; grade: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return levels.flatMap((l) =>
    l.grades.map((g) => ({ level: l.slug, grade: "lop-" + g })),
  );
}
async function find(level: string, grade: string) {
  const c = await getContent();
  const l = levels.find((x) => x.slug === level);
  const g = c.grades.find((x) => "lop-" + x.grade === grade);
  return l && g && l.grades.includes(g.grade) ? { l, g, c } : undefined;
}
export async function generateMetadata({ params }: Props) {
  const p = await params;
  const hit = await find(p.level, p.grade);
  if (!hit) return {};
  return pageMeta({
    title: "Toán lớp " + hit.g.grade,
    description:
      "Chương trình Toán lớp " +
      hit.g.grade +
      " tại INFIMATH: nội dung hai học kỳ, lịch học các lớp và giáo viên đứng lớp. " +
      hit.g.intro,
    path: gradeUrl(hit.g.grade),
  });
}
export default async function Page({ params }: Props) {
  const p = await params;
  const hit = await find(p.level, p.grade);
  if (!hit) notFound();
  const { l, g } = hit;
  const { site, terms } = hit.c;
  // Các thầy cô đang dạy những lớp của khối này.
  const staff = [
    ...new Set(
      list("schedules", { facet: String(g.grade), limit: 200 }).items.map(
        (s) => s.teacher,
      ),
    ),
  ]
    .map((slug) => record("teachers", slug))
    .filter((t) => t !== undefined);
  return (
    <>
      <Intro
        photo={6}
        title={"Toán lớp " + g.grade}
        desc={"Năm học " + site.schoolYear + " · 2 buổi mỗi tuần"}
        trail={[
          ["Chương trình học", "/chuong-trinh-hoc/"],
          [l.title, "/chuong-trinh-hoc/" + l.slug + "/"],
        ]}
      />
      <div className="wrap section">
        <div className="chips grade-nav">
          {l.grades.map((n) => (
            <Link
              key={n}
              href={gradeUrl(n)}
              aria-current={n === g.grade ? "page" : undefined}
            >
              Lớp {n}
            </Link>
          ))}
        </div>
        <div className="course-detail">
          <div
            style={{ background: l.bg }}
            className="rounded-lg grid place-items-center p-8"
          >
            <img
              width={290}
              height={290}
              src={"/images/object-" + l.icon + ".webp"}
              alt=""
            />
          </div>
          <div>
            <h2>Giới thiệu chương trình lớp {g.grade}</h2>
            <p className="mt-4 leading-loose">{g.intro}</p>
            <p className="mt-4">
              Giáo viên phụ trách:{" "}
              {staff.map((t, i) => (
                <span key={t.slug}>
                  {i > 0 && ", "}
                  <Link
                    className="text-link"
                    href={"/giao-vien/" + t.slug + "/"}
                  >
                    {t.name}
                  </Link>
                </span>
              ))}
            </p>
          </div>
        </div>
        <div className="mt-16">
          <SectionHead
            title={"Nội dung học năm " + site.schoolYear}
            sub="Mỗi học kỳ gồm các chuyên đề chính dưới đây, xen kẽ các buổi ôn tập và kiểm tra."
          />
          <div className="grid md:grid-cols-2 gap-6">
            {[g.hk1, g.hk2].map((topics, i) => (
              <div key={i} className="term">
                <h3>{terms[i]?.name}</h3>
                <p>
                  {terms[i]?.from} – {terms[i]?.to}
                </p>
                <ul>
                  {topics.map((line) => (
                    <li key={line}>
                      <Check size={18} />
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          {terms[2] && (
            <p className="mt-5 text-center">
              {terms[2].name} ({terms[2].from} – {terms[2].to}): ôn tập và làm
              quen chương trình năm học mới.
            </p>
          )}
        </div>
        <div className="mt-16">
          <SectionHead
            title={"Lịch học lớp " + g.grade}
            sub="Chọn lớp có ngày học và hình thức phù hợp rồi bấm Đăng ký."
          />
          <ClassList grade={g.grade} />
          <div className="center">
            <Link className="btn primary" href="/dang-ky-test/">
              Đăng ký test năng lực
            </Link>
          </div>
        </div>
      </div>
      <Banner />
    </>
  );
}
