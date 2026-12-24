import { ClipboardPen, MessagesSquare, PencilRuler } from "lucide-react";

const steps = [
  {
    Icon: ClipboardPen,
    title: "Gửi phiếu đăng ký",
    text: "Phụ huynh điền phiếu và chọn đợt test. Trung tâm gọi lại để xác nhận lịch.",
  },
  {
    Icon: PencilRuler,
    title: "Con làm bài test",
    text: "Làm bài tại trung tâm hoặc trực tuyến có giáo viên giám sát, chỉ cần bút và giấy nháp.",
  },
  {
    Icon: MessagesSquare,
    title: "Nhận kết quả, xếp lớp",
    text: "Trong vòng 3 ngày, thầy cô gửi kết quả kèm nhận xét và gợi ý lớp học phù hợp.",
  },
];

// Ba bước từ lúc đăng ký đến khi nhận kết quả.
export function TestProcess() {
  return (
    <section className="soft test-process">
      <div className="wrap section">
        <h2>Từ đăng ký đến xếp lớp</h2>
        <ol>
          {steps.map(({ Icon, title, text }) => (
            <li key={title}>
              <span className="dot">
                <Icon size={24} strokeWidth={1.7} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
