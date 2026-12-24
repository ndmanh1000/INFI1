import Link from "next/link";
import Hero from "@/components/home/Hero";
import { About } from "@/components/sections/About";
import { AppBadges } from "@/components/sections/AppBadges";
import { Banner } from "@/components/sections/Banner";
import { Lessons, Stories } from "@/components/sections/ArticleCards";
import { LevelGrid } from "@/components/sections/LevelGrid";
import { SectionHead } from "@/components/sections/SectionHead";
import { Teachers } from "@/components/sections/Teachers";
import { TestAside } from "@/components/sections/TestAside";
import { ArrowRight, Smartphone } from "lucide-react";
import { Shapes } from "@/components/decor/Shapes";
import { pageMeta, DEFAULT_DESC } from "@/lib/seo";

export const metadata = pageMeta({ description: DEFAULT_DESC, path: "/" });
export default function Home() {
  return (
    <>
      <Hero />
      <section className="soft decor">
        <Shapes v={0} />
        <div className="section wrap">
          <About />
        </div>
      </section>
      <section className="wrap section">
        <SectionHead
          title="Chương trình học"
          sub="Chọn lớp của con để xem nội dung và lịch học trong năm."
          link={["Tổng quan chương trình", "/chuong-trinh-hoc/"]}
        />
        <LevelGrid />
      </section>
      <section className="soft decor">
        <Shapes v={2} />
        <div className="wrap section split">
          <div className="split-text">
            <p className="eyebrow">
              <span className="kicker-line" />
              Đội ngũ giáo viên
            </p>
            <h2>Thầy cô trực tiếp đứng lớp</h2>
            <p>
              Mỗi khối lớp có giáo viên phụ trách riêng, theo con suốt năm học
              và trao đổi với phụ huynh sau từng tháng.
            </p>
            <Link className="more" href="/giao-vien/">
              Xem tất cả thầy cô
              <ArrowRight size={18} />
            </Link>
          </div>
          <Teachers limit={4} />
        </div>
      </section>
      <section className="wrap section">
        <SectionHead
          title="Thư viện kiến thức"
          sub="Bài viết theo từng cấp học, kèm tài liệu để tải về luyện tập."
          link={["Vào thư viện", "/thu-vien/"]}
        />
        <Lessons limit={4} variant="feature" />
      </section>
      <section className="app-band">
        <div className="wrap">
          <div className="app-icon">
            <Smartphone size={56} strokeWidth={1.6} />
          </div>
          <div>
            <h2>App học tập Infimath</h2>
            <p>
              Làm bài sau mỗi buổi học, xem lời giải và theo dõi tiến bộ của con
              ngay trên điện thoại.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/app-hoc-tap/" className="btn primary">
                Tìm hiểu và tải App
              </Link>
              <AppBadges />
            </div>
          </div>
        </div>
      </section>
      <section className="wrap section news-split">
        <div>
          <SectionHead title="Tin tức" link={["Tất cả tin tức", "/tin-tuc/"]} />
          <Stories limit={4} variant="list" />
        </div>
        <TestAside />
      </section>
      <Banner />
    </>
  );
}
