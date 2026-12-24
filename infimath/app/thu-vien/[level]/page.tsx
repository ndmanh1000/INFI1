import { notFound } from "next/navigation";
import { Intro } from "@/components/sections/Intro";
import { Banner } from "@/components/sections/Banner";
import { Lessons } from "@/components/sections/ArticleCards";
import { Tabs } from "@/components/sections/Tabs";
import { SectionHead } from "@/components/sections/SectionHead";
import { DocumentBrowser } from "@/components/library/DocumentBrowser";
import { levels } from "@/lib/content";
import { queryDocs } from "@/lib/docs-query";
import { DOCS_LOCAL } from "@/lib/documents";
import { localDemo } from "@/lib/enrollment";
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
    title: "Thư viện kiến thức " + l.title,
    description:
      "Tài liệu, đề luyện tập và bài viết kiến thức Toán " +
      l.title +
      " (" +
      l.range +
      "), xem ngay hoặc tải về.",
    path: "/thu-vien/" + l.slug + "/",
  });
}
export default async function Page({ params }: Props) {
  const { level } = await params;
  const l = levels.find((x) => x.slug === level);
  if (!l) notFound();
  const docs = queryDocs({
    level: l.slug,
    limit: localDemo ? 5000 : DOCS_LOCAL,
  });
  return (
    <>
      <Intro
        photo={3}
        title={"Kiến thức Toán " + l.title}
        desc={
          "Tài liệu, đề luyện tập và bài viết cho học sinh " +
          l.range.toLowerCase() +
          "."
        }
        trail={[["Thư viện kiến thức", "/thu-vien/"]]}
      />
      <div className="wrap section">
        <Tabs
          now={"/thu-vien/" + l.slug + "/"}
          items={[
            ["Tất cả", "/thu-vien/"],
            ...levels.map((x) => [x.title, "/thu-vien/" + x.slug + "/"]),
          ]}
        />
        <SectionHead
          title={"Tài liệu và đề luyện tập " + l.title}
          sub="Bấm Xem để mở ngay trên trình duyệt hoặc Tải về để in ra."
        />
        <DocumentBrowser
          initial={docs.items}
          total={docs.total}
          level={l.slug}
        />
      </div>
      <section className="soft">
        <div className="wrap section">
          <SectionHead title="Bài viết kiến thức" />
          <Lessons level={l.slug} />
        </div>
      </section>
      <Banner />
    </>
  );
}
