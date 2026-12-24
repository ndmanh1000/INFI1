import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink, FileText } from "lucide-react";
import { Banner } from "@/components/sections/Banner";
import { gradeUrl, levels } from "@/lib/content";
import { localDemo } from "@/lib/enrollment";
import { responsive, SIZES } from "@/lib/images";
import { find as record, list } from "@/lib/records";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  SITE_NAME,
  abs,
  breadcrumbLd,
  isoDate,
  pageMeta,
  shareImage,
} from "@/lib/seo";
type Props = { params: Promise<{ level: string; slug: string }> };
// Dựng sẵn các bài mới nhất lúc build, bài cũ hơn dựng khi có người mở lần đầu.
export function generateStaticParams() {
  const library = list("library", { limit: localDemo ? 5000 : 50 }).items;
  return library.map(({ level, slug }) => ({ level, slug }));
}
const find = (p: { level: string; slug: string }) => {
  const a = record("library", p.slug);
  return a?.level === p.level ? a : undefined;
};
export async function generateMetadata({ params }: Props) {
  const p = find(await params);
  if (!p) return {};
  return pageMeta({
    title: p.title,
    description: p.summary,
    path: "/thu-vien/" + p.level + "/" + p.slug + "/",
    photo: p.photo,
    article: { published: p.date },
  });
}
export default async function Page({ params }: Props) {
  const p = find(await params);
  const level = levels.find((l) => l.slug === p?.level);
  if (!p || !level) notFound();
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: p.title,
          description: p.summary,
          image: [abs(shareImage(p.photo).url)],
          ...(isoDate(p.date) ? { datePublished: isoDate(p.date) } : {}),
          mainEntityOfPage: abs("/thu-vien/" + p.level + "/" + p.slug + "/"),
          author: { "@type": "Organization", name: SITE_NAME, url: abs("/") },
          publisher: {
            "@type": "Organization",
            name: SITE_NAME,
            logo: { "@type": "ImageObject", url: abs("/logo.svg") },
          },
        }}
      />
      <JsonLd
        data={breadcrumbLd([
          ["Trang chủ", "/"],
          ["Thư viện kiến thức", "/thu-vien/"],
          [level.title, "/thu-vien/" + level.slug + "/"],
        ])}
      />
      <article className="article wrap section">
        <p className="crumb !mb-0">
          <Link href="/thu-vien/">Thư viện kiến thức</Link>
          <span>/</span>
          <Link href={"/thu-vien/" + level.slug + "/"}>{level.title}</Link>
        </p>
        <h1>{p.title}</h1>
        <p>
          <Link className="text-link" href={gradeUrl(p.grade)}>
            Toán lớp {p.grade}
          </Link>{" "}
          · {p.date}
        </p>
        <p className="font-semibold">{p.summary}</p>
        <img
          width={618}
          height={412}
          className="rounded-lg w-full"
          src={p.photo}
          {...responsive(p.photo, SIZES.article)}
          alt={p.title}
        />
        {p.body.map(([title, desc]) => (
          <div key={title}>
            <h2>{title}</h2>
            <p>{desc}</p>
          </div>
        ))}
        {p.files.length > 0 && (
          <div className="files">
            <h2>Tài liệu đính kèm</h2>
            {p.files.map((f) => {
              const drive = f.url.includes("google.com");
              return (
                <a
                  key={f.url}
                  href={f.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FileText size={26} />
                  <span>
                    <b>{f.name}</b>
                    <small>
                      {drive
                        ? "Mở trên Google Drive để xem và tải về"
                        : "Mở tài liệu để xem và tải về"}
                    </small>
                  </span>
                  <ExternalLink size={19} />
                </a>
              );
            })}
          </div>
        )}
        <Link
          className="btn outline-btn"
          href={"/thu-vien/" + level.slug + "/"}
        >
          Bài viết khác của {level.title}
        </Link>
      </article>
      <Banner />
    </>
  );
}
