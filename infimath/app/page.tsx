import Link from "next/link";
import Hero from "@/components/Hero";
import {
  About,
  CourseGrid,
  SectionHead,
  Stories,
  Teachers,
  Banner,
} from "@/components/Blocks";
import { BookOpen } from "lucide-react";

export default function Home() {
  return (
    <>
      <Hero />
      <section className="wrap programs">
        <SectionHead title="Chương trình học" />
        <CourseGrid />
      </section>
      <section className="soft">
        <div className="section wrap">
          <About />
        </div>
      </section>
      <section>
        <Teachers />
      </section>
      <section className="honor-band">
        <div className="wrap flex items-center gap-6 sm:gap-12">
          <img
            width={240}
            height={240}
            src="/images/object-5.webp"
            alt=""
            loading="lazy"
          />
          <div>
            <h2>Bảng vàng INFIMATH</h2>
            <p>
              Gặp gỡ những gương mặt tiêu biểu trong các kỳ thi và hoạt động
              Toán học.
            </p>
            <Link href="/bang-vang/" className="btn primary">
              Xem bảng vàng
            </Link>
          </div>
        </div>
      </section>
      <section className="wrap section">
        <SectionHead title="Tin tức và góc học tập" />
        <Stories />
        <div className="center">
          <Link href="/tin-tuc/" className="btn outline-btn">
            Tất cả tin tức
          </Link>
          <Link href="/thu-vien/" className="btn primary">
            <BookOpen size={18} />
            Thư viện tài liệu
          </Link>
        </div>
      </section>
      <Banner />
    </>
  );
}
