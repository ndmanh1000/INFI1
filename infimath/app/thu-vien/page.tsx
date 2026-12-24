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
export const metadata = pageMeta({
  title: "Thư viện kiến thức",
  description:
    "Tài liệu và đề luyện tập Toán theo từng khối lớp từ lớp 1 đến lớp 12, xem ngay hoặc tải về, kèm các bài viết kiến thức theo cấp học.",
  path: "/thu-vien/",
});
export default function Page() {
  const docs = queryDocs({ limit: localDemo ? 5000 : DOCS_LOCAL });
  return (
    <>
      <Intro
        photo={3}
        title="Thư viện kiến thức"
        desc="Tài liệu và đề luyện tập Toán theo từng khối lớp, bấm xem ngay hoặc tải về. Kèm các bài viết kiến thức theo cấp học."
      />
      <div className="wrap section">
        <Tabs
          now="/thu-vien/"
          items={[
            ["Tất cả", "/thu-vien/"],
            ...levels.map((l) => [l.title, "/thu-vien/" + l.slug + "/"]),
          ]}
        />
        <SectionHead
          title="Tài liệu và đề luyện tập"
          sub="Chọn lớp của con, bấm Xem để mở ngay trên trình duyệt hoặc Tải về để in ra."
        />
        <DocumentBrowser initial={docs.items} total={docs.total} />
      </div>
      <section className="soft">
        <div className="wrap section">
          <SectionHead title="Bài viết kiến thức" />
          <Lessons />
        </div>
      </section>
      <Banner />
    </>
  );
}
