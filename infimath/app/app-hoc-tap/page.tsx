import { Intro } from "@/components/sections/Intro";
import { Banner } from "@/components/sections/Banner";
import { AppShowcase } from "@/components/app/AppShowcase";
import { AppFeatures } from "@/components/app/AppFeatures";
import { AppInstall } from "@/components/app/AppInstall";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta({
  title: "App học tập Infimath",
  description:
    "App học tập Infimath đồng hành cùng lớp học: học sinh làm bài và xem lời giải, phụ huynh theo dõi tiến bộ của con mỗi tuần.",
  path: "/app-hoc-tap/",
});
export default function Page() {
  return (
    <>
      <Intro
        photo={2}
        title="App học tập Infimath"
        desc="Ứng dụng đồng hành cùng lớp học: làm bài, xem lời giải và theo dõi tiến bộ của con mỗi tuần."
      />
      <AppShowcase />
      <AppFeatures />
      <AppInstall />
      <Banner />
    </>
  );
}
