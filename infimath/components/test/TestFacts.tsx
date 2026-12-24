import { Clock, FileCheck2, MapPin, Users } from "lucide-react";

const facts = [
  {
    Icon: Users,
    label: "Đối tượng",
    text: "Học sinh từ lớp 1 đến lớp 12 chưa học tại INFIMATH.",
  },
  {
    Icon: Clock,
    label: "Thời lượng",
    text: "Lớp 1 – 5 làm bài 45 phút, lớp 6 – 12 làm bài 60 phút. Sau đó thầy cô trao đổi nhanh với phụ huynh.",
  },
  {
    Icon: FileCheck2,
    label: "Nội dung",
    text: "Kiến thức Toán của lớp con đang học, gồm phần cơ bản và một số câu vận dụng. Con chỉ cần mang bút và giấy nháp.",
  },
  {
    Icon: MapPin,
    label: "Hình thức",
    text: "Làm bài tại trung tâm hoặc trực tuyến có giáo viên giám sát. Kết quả và nhận xét được gửi trong vòng 3 ngày.",
  },
];

// Thông tin bài test dạng bảng kẻ dòng: nhãn bên trái, mô tả bên phải.
export function TestFacts() {
  return (
    <section>
      <h2>Thông tin bài test</h2>
      <dl className="test-facts">
        {facts.map(({ Icon, label, text }) => (
          <div key={label}>
            <dt>
              <Icon size={20} />
              {label}
            </dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
