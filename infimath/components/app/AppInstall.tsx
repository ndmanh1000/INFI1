import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Sample } from "@/components/sections/Sample";

const steps = [
  [
    "Mở kho ứng dụng",
    "Trên iPhone hoặc iPad, mở App Store. Trên điện thoại hoặc máy tính bảng Android, mở Google Play (CH Play).",
  ],
  [
    "Tìm “Infimath”",
    "Nhập Infimath vào ô tìm kiếm, chọn ứng dụng có logo INFIMATH rồi bấm Nhận hoặc Cài đặt.",
  ],
  [
    "Đăng nhập",
    "Mở App, nhập số điện thoại phụ huynh đã đăng ký với trung tâm và mật khẩu được cấp khi nhập học.",
  ],
  [
    "Chọn lớp của con",
    "Sau khi đăng nhập, App hiển thị lớp con đang học cùng bài tập của tuần. Bật thông báo để không bỏ lỡ lịch học.",
  ],
];

// Hướng dẫn tải và đăng nhập: tiêu đề đứng yên bên trái, bốn bước bên phải.
export function AppInstall() {
  return (
    <section className="wrap section app-install">
      <div className="app-install-head">
        <h2>Cách tải và đăng nhập</h2>
        <p>
          Bốn bước, mất khoảng vài phút. Tài khoản được cấp khi con nhập học.
        </p>
        <div className="app-help">
          <b>Chưa có tài khoản hoặc quên mật khẩu?</b>
          <Link className="more" href="/lien-he/">
            Liên hệ trung tâm
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
      <div>
        <ol>
          {steps.map(([title, text]) => (
            <li key={title}>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
        <Sample>Mô tả tính năng và cách tải App ở đây là nội dung mẫu.</Sample>
      </div>
    </section>
  );
}
