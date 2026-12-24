import { BarChart3, BellRing, ListChecks, PlayCircle } from "lucide-react";

const features = [
  {
    Icon: ListChecks,
    title: "Bài tập theo buổi học",
    text: "Bài luyện tập bám sát nội dung vừa học trên lớp, có hạn nộp rõ ràng.",
  },
  {
    Icon: PlayCircle,
    title: "Lời giải chi tiết",
    text: "Sau khi nộp bài, con xem lời giải từng bước và video chữa bài của thầy cô.",
  },
  {
    Icon: BarChart3,
    title: "Báo cáo tiến bộ",
    text: "Thống kê số bài đã làm, tỉ lệ đúng theo chuyên đề và nhận xét của giáo viên.",
  },
  {
    Icon: BellRing,
    title: "Nhắc lịch học",
    text: "Thông báo lịch học, lịch kiểm tra và bài tập sắp đến hạn cho cả con và phụ huynh.",
  },
];

// Dải nền đậm liệt kê bốn tính năng chính của App.
export function AppFeatures() {
  return (
    <section className="app-features">
      <div className="wrap section">
        <div className="app-features-head">
          <h2>App có những gì?</h2>
          <p>
            Bốn việc con và phụ huynh dùng nhiều nhất, gói gọn trong một ứng
            dụng.
          </p>
        </div>
        <ul>
          {features.map(({ Icon, title, text }, i) => (
            <li key={title}>
              <span className="num">0{i + 1}</span>
              <Icon size={30} strokeWidth={1.6} />
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
