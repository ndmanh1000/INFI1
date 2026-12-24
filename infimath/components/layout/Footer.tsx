"use client";
import Link from "next/link";
import {
  Search,
  PhoneCall,
  ClipboardCheck,
  GraduationCap,
  Mail,
  MapPin,
  MessageCircle,
  Files,
  Smartphone,
} from "lucide-react";
import { useSiteData } from "@/components/layout/SiteData";
import { Wave } from "@/components/decor/Wave";
import { Logo } from "@/components/layout/Logo";
import { Register } from "@/components/layout/RegisterButton";

// Chân trang dùng chung cho mọi trang.
export function Footer() {
  const { site } = useSiteData();
  return (
    <footer>
      <Wave className="footer-wave" />
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Logo />
            <p className="mt-3 font-semibold text-lg">{site.slogan}</p>
            <p className="mt-3">
              Lớp Toán tại trung tâm và trực tuyến cho học sinh từ lớp 1 đến lớp
              12.
            </p>
          </div>
          <div>
            <h3>Về INFIMATH</h3>
            <Link href="/gioi-thieu/">Giới thiệu</Link>
            <Link href="/giao-vien/">Đội ngũ giáo viên</Link>
            <Link href="/tin-tuc/">Tin tức</Link>
            <Link href="/tin-tuc/tin-tuyen-dung/">Tuyển dụng</Link>
          </div>
          <div>
            <h3>Học tập</h3>
            <Link href="/chuong-trinh-hoc/">
              <GraduationCap />
              Chương trình học
            </Link>
            <Link href="/thu-vien/">
              <Files />
              Thư viện kiến thức
            </Link>
            <Link href="/app-hoc-tap/">
              <Smartphone />
              App học tập Infimath
            </Link>
            <Link href="/dang-ky-test/">
              <ClipboardCheck />
              Đăng ký test năng lực
            </Link>
            <Link href="/tra-cuu/">
              <Search />
              Tra cứu đăng ký
            </Link>
          </div>
          <div>
            <h3>Liên hệ</h3>
            {site.phone && (
              <a href={"tel:" + site.phone.replace(/\s/g, "")}>
                <PhoneCall />
                {site.phone}
              </a>
            )}
            {site.email && (
              <a href={"mailto:" + site.email}>
                <Mail />
                {site.email}
              </a>
            )}
            {site.address && (
              <p>
                <MapPin />
                {site.address}
              </p>
            )}
            <Link href="/lien-he/">
              <MessageCircle />
              Gửi lời nhắn
            </Link>
            <Register className="btn primary mt-4" />
          </div>
        </div>
        <div className="bottom-row">
          <span>© 2026 INFIMATH</span>
          <Link href="/chinh-sach-bao-mat/">Chính sách bảo mật</Link>
          {site.demo && (
            <span>
              Website mẫu · Hình ảnh, thông tin lớp và nhân sự mang tính minh
              họa.
            </span>
          )}
        </div>
      </div>
    </footer>
  );
}
