import { posts } from "@/lib/content";
import { Banner, Sample } from "@/components/Blocks";
import Link from "next/link";
import { notFound } from "next/navigation";
export const dynamicParams = false;
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return { title: posts.find((p) => p.slug === slug)?.title };
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const p = posts.find((a) => a.slug === slug);
  if (!p) notFound();
  return (
    <>
      <article className="article wrap section">
        <Link className="text-link" href="/tin-tuc/">
          Tin tức
        </Link>
        <h1>{p.title}</h1>
        <p>
          {p.category} · {p.date}
        </p>
        <p className="font-semibold">{p.summary}</p>
        <img
          width={618}
          height={412}
          className="rounded-2xl w-full"
          src={"/images/campus/" + p.photo + ".webp"}
          alt=""
        />
        {p.body.map(([title, desc]) => (
          <div key={title}>
            <h2>{title}</h2>
            <p>{desc}</p>
          </div>
        ))}
        {p.category === "Tuyển sinh" ? (
          <>
            <Sample>Thông tin tuyển sinh và lịch khai giảng mẫu.</Sample>
            <Link className="btn primary" href="/lich-khai-giang/">
              Xem lịch khai giảng
            </Link>
          </>
        ) : (
          <Link className="btn outline-btn" href="/thu-vien/">
            Xem bài tập có lời giải
          </Link>
        )}
      </article>
      <Banner />
    </>
  );
}
