import { Intro } from "@/components/sections/Intro";
import { Stories } from "@/components/sections/ArticleCards";
import { Banner } from "@/components/sections/Banner";
import { Tabs } from "@/components/sections/Tabs";
import { newsCategories } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta({
  title: "Tin tức",
  description:
    "Tin tức INFIMATH: hoạt động của trung tâm, lịch khai giảng, thông tin giáo dục và tuyển dụng.",
  path: "/tin-tuc/",
});
export default function Page() {
  return (
    <>
      <Intro
        photo={4}
        title="Tin tức"
        desc="Hoạt động của INFIMATH, thông tin giáo dục và cơ hội việc làm tại trung tâm."
      />
      <div className="wrap section">
        <Tabs
          now="/tin-tuc/"
          items={[
            ["Tất cả", "/tin-tuc/"],
            ...newsCategories.map((c) => [c.title, "/tin-tuc/" + c.slug + "/"]),
          ]}
        />
        <Stories />
      </div>
      <Banner />
    </>
  );
}
