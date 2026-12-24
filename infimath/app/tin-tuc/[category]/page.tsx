import { notFound } from "next/navigation";
import { Intro } from "@/components/sections/Intro";
import { Stories } from "@/components/sections/ArticleCards";
import { Banner } from "@/components/sections/Banner";
import { Tabs } from "@/components/sections/Tabs";
import { newsCategories } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
type Props = { params: Promise<{ category: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return newsCategories.map(({ slug }) => ({ category: slug }));
}
export async function generateMetadata({ params }: Props) {
  const { category } = await params;
  const c = newsCategories.find((x) => x.slug === category);
  if (!c) return {};
  return pageMeta({
    title: c.title,
    description:
      c.title + " của INFIMATH: các bài viết mới nhất trong chuyên mục.",
    path: "/tin-tuc/" + c.slug + "/",
  });
}
export default async function Page({ params }: Props) {
  const { category } = await params;
  const c = newsCategories.find((x) => x.slug === category);
  if (!c) notFound();
  return (
    <>
      <Intro photo={4} title={c.title} trail={[["Tin tức", "/tin-tuc/"]]} />
      <div className="wrap section">
        <Tabs
          now={"/tin-tuc/" + c.slug + "/"}
          items={[
            ["Tất cả", "/tin-tuc/"],
            ...newsCategories.map((x) => [x.title, "/tin-tuc/" + x.slug + "/"]),
          ]}
        />
        <Stories category={c.slug} />
      </div>
      <Banner />
    </>
  );
}
