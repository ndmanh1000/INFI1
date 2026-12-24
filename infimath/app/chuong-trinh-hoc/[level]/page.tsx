import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Intro } from "@/components/sections/Intro";
import { Banner } from "@/components/sections/Banner";
import { Tabs } from "@/components/sections/Tabs";
import { gradeUrl, levels } from "@/lib/content";
import { getContent } from "@/lib/store";
import { pageMeta } from "@/lib/seo";
type Props = { params: Promise<{ level: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return levels.map(({ slug }) => ({ level: slug }));
}
export async function generateMetadata({ params }: Props) {
  const { level } = await params;
  const l = levels.find((x) => x.slug === level);
  if (!l) return {};
  return pageMeta({
    title: "Chương trình Toán " + l.title,
    description:
      "Chương trình Toán " +
      l.title +
      " (" +
      l.range +
      ") tại INFIMATH. " +
      l.outline,
    path: "/chuong-trinh-hoc/" + l.slug + "/",
  });
}
export default async function Page({ params }: Props) {
  const { level } = await params;
  const l = levels.find((x) => x.slug === level);
  if (!l) notFound();
  const { grades } = await getContent();
  return (
    <>
      <Intro
        photo={6}
        title={"Toán " + l.title}
        desc={l.range + " · " + l.outline}
        trail={[["Chương trình học", "/chuong-trinh-hoc/"]]}
      />
      <section className="wrap section">
        <Tabs
          now={"/chuong-trinh-hoc/" + l.slug + "/"}
          items={levels.map((x) => [
            x.title,
            "/chuong-trinh-hoc/" + x.slug + "/",
          ])}
        />
        <div className="grade-list">
          {grades
            .filter((g) => l.grades.includes(g.grade))
            .map((g) => (
              <Link
                key={g.grade}
                href={gradeUrl(g.grade)}
                className="grade-card"
              >
                <span style={{ background: l.bg, color: l.tone }}>
                  {g.grade}
                </span>
                <div>
                  <h2>Toán lớp {g.grade}</h2>
                  <p>{g.intro}</p>
                  <strong>
                    Nội dung và lịch học <ArrowRight size={17} />
                  </strong>
                </div>
              </Link>
            ))}
        </div>
      </section>
      <Banner />
    </>
  );
}
