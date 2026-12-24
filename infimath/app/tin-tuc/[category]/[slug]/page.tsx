import Link from "next/link";
import { notFound } from "next/navigation";
import { Banner } from "@/components/sections/Banner";
import { categoryOf } from "@/lib/content";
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
type Props = { params: Promise<{ category: string; slug: string }> };
// Dựng sẵn các tin mới nhất lúc build, tin cũ hơn dựng khi có người mở lần đầu.
export function generateStaticParams() {
  const posts = list("posts", { limit: localDemo ? 5000 : 50 }).items;
  return posts.map(({ category, slug }) => ({ category, slug }));
}
const find = (p: { category: string; slug: string }) => {
  const a = record("posts", p.slug);
  return a?.category === p.category ? a : undefined;
};
export async function generateMetadata({ params }: Props) {
  const p = find(await params);
  if (!p) return {};
  return pageMeta({
    title: p.title,
    description: p.summary,
    path: "/tin-tuc/" + p.category + "/" + p.slug + "/",
    photo: p.photo,
    article: { published: p.date },
  });
}
export default async function Page({ params }: Props) {
  const p = find(await params);
  const c = p && categoryOf(p.category);
  if (!p || !c) notFound();
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "NewsArticle",
          headline: p.title,
          description: p.summary,
          image: [abs(shareImage(p.photo).url)],
          ...(isoDate(p.date) ? { datePublished: isoDate(p.date) } : {}),
          mainEntityOfPage: abs("/tin-tuc/" + p.category + "/" + p.slug + "/"),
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
          ["Tin tức", "/tin-tuc/"],
          [c.title, "/tin-tuc/" + c.slug + "/"],
        ])}
      />
      <article className="article wrap section">
        <p className="crumb !mb-0">
          <Link href="/tin-tuc/">Tin tức</Link>
          <span>/</span>
          <Link href={"/tin-tuc/" + c.slug + "/"}>{c.title}</Link>
        </p>
        <h1>{p.title}</h1>
        <p>
          {c.title} · {p.date}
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
        <div className="flex flex-wrap gap-3">
          {p.category === "tin-tuyen-dung" ? (
            <Link className="btn primary" href="/lien-he/">
              Liên hệ ứng tuyển
            </Link>
          ) : (
            <Link className="btn primary" href="/chuong-trinh-hoc/">
              Xem chương trình học
            </Link>
          )}
          <Link className="btn outline-btn" href={"/tin-tuc/" + c.slug + "/"}>
            Bài khác trong {c.title}
          </Link>
        </div>
      </article>
      <Banner />
    </>
  );
}
