import Link from "next/link";
import { notFound } from "next/navigation";
import { Award } from "lucide-react";
import { Intro } from "@/components/sections/Intro";
import { Banner } from "@/components/sections/Banner";
import { Sample } from "@/components/sections/Sample";
import { gradeUrl } from "@/lib/content";
import { localDemo } from "@/lib/enrollment";
import { responsive, SIZES } from "@/lib/images";
import { all, find, list } from "@/lib/records";
import { JsonLd } from "@/components/seo/JsonLd";
import { abs, pageMeta, siteUrl } from "@/lib/seo";
type Props = { params: Promise<{ slug: string }> };
// Dựng sẵn một số trang lúc build, các trang còn lại dựng khi có người mở lần đầu.
export function generateStaticParams() {
  const teachers = list("teachers", { limit: localDemo ? 5000 : 50 }).items;
  return teachers.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const t = find("teachers", slug);
  if (!t) return {};
  return pageMeta({
    title: t.name,
    description: t.name + ", " + t.title + " tại INFIMATH. " + t.bio,
    path: "/giao-vien/" + t.slug + "/",
    photo: t.photo,
  });
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const t = find("teachers", slug);
  if (!t) notFound();
  const classes = [
    ...new Set(
      all("schedules")
        .filter((s) => s.teacher === slug)
        .map((s) => s.grade),
    ),
  ];
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: t.name,
          jobTitle: t.title,
          description: t.bio,
          image: abs(t.photo),
          url: abs("/giao-vien/" + t.slug + "/"),
          worksFor: { "@id": siteUrl + "/#org" },
        }}
      />
      <Intro
        photo={5}
        title={t.name}
        desc={t.title}
        trail={[["Đội ngũ giáo viên", "/giao-vien/"]]}
      />
      <div className="wrap section">
        <div className="profile">
          <img
            width={620}
            height={620}
            src={t.photo}
            {...responsive(t.photo, SIZES.profile)}
            alt={"Ảnh " + t.name}
          />
          <div>
            <p className="eyebrow">
              <span className="kicker-line" />
              {t.subject}
            </p>
            <h2>{t.name}</h2>
            <p className="font-semibold text-jade">{t.title}</p>
            <p className="mt-5 leading-loose">{t.bio}</p>
            <h3 className="mt-8 mb-3">Thành tích và kinh nghiệm</h3>
            <ul className="space-y-3">
              {t.achievements.map((line) => (
                <li key={line} className="flex items-start gap-3">
                  <Award className="mt-1 text-[#f0a000] shrink-0" size={19} />
                  {line}
                </li>
              ))}
            </ul>
            <h3 className="mt-8 mb-3">Lớp đang giảng dạy</h3>
            <div className="chips">
              {classes.map((g) => (
                <Link key={g} href={gradeUrl(g)}>
                  Lớp {g}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <Sample>Hình ảnh và hồ sơ giáo viên ở đây là dữ liệu minh họa.</Sample>
        <div className="center">
          <Link className="btn outline-btn" href="/giao-vien/">
            Xem các thầy cô khác
          </Link>
        </div>
      </div>
      <Banner />
    </>
  );
}
