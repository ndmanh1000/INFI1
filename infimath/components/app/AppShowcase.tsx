import { AppBadges } from "@/components/sections/AppBadges";
import { PhoneMockup } from "@/components/app/PhoneMockup";

const facts = [
  ["Dành cho", "Học sinh INFIMATH"],
  ["Thiết bị", "iPhone, iPad, Android"],
  ["Tài khoản", "Cấp khi nhập học"],
];

// Phần mở đầu trang App: giới thiệu ngắn, nút tải và hình minh họa điện thoại.
export function AppShowcase() {
  return (
    <section className="wrap section app-showcase">
      <div className="app-copy">
        <p className="app-kicker">Ứng dụng học Toán</p>
        <h2>Luyện Toán mỗi ngày, ngay trên điện thoại</h2>
        <p>
          Sau mỗi buổi học, thầy cô giao bài trên App. Con làm bài, nộp bài và
          xem lại lời giải chi tiết. Phụ huynh nhận báo cáo để biết con đã luyện
          những gì và còn vướng ở đâu.
        </p>
        <AppBadges />
        <dl className="app-facts">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <PhoneMockup />
    </section>
  );
}
