import { BarChart3, BellRing, Check, Clock3 } from "lucide-react";

const tasks = [
  ["Phân số · Bài 3", "Đã nộp", true],
  ["Số nguyên · Bài 1", "Đã nộp", true],
  ["Hình học · Bài 2", "Hạn: Thứ 6", false],
] as const;
const bars = [
  ["Số học", 86],
  ["Đại số", 72],
  ["Hình học", 58],
] as const;

// Hình minh họa màn hình App, chỉ để trang trí nên ẩn với trình đọc màn hình.
export function PhoneMockup() {
  return (
    <div className="phone-stage" aria-hidden="true">
      <span className="phone-block" />
      <span className="phone-ring" />
      <div className="phone">
        <span className="phone-notch" />
        <div className="phone-screen">
          <div className="phone-top">
            <small>Lớp 6A · Tuần 12</small>
            <b>Bài tập tuần này</b>
            <div className="phone-progress">
              <i style={{ width: "67%" }} />
            </div>
            <small>Đã làm 2 / 3 bài</small>
          </div>
          <ul className="phone-tasks">
            {tasks.map(([name, state, done]) => (
              <li key={name} className={done ? "done" : ""}>
                <span className="tick">
                  {done ? <Check size={13} /> : <Clock3 size={13} />}
                </span>
                <b>{name}</b>
                <small>{state}</small>
              </li>
            ))}
          </ul>
          <div className="phone-chart">
            <b>
              <BarChart3 size={14} /> Tỉ lệ đúng theo chuyên đề
            </b>
            {bars.map(([name, value]) => (
              <div key={name}>
                <small>{name}</small>
                <span>
                  <i style={{ width: value + "%" }} />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="phone-chip one">
        <Check size={16} />
        <span>
          <b>8 / 10</b> câu đúng
        </span>
      </div>
      <div className="phone-chip two">
        <BellRing size={16} />
        <span>
          Kiểm tra: <b>Thứ 7</b>
        </span>
      </div>
    </div>
  );
}
