const stats = [
  ["Miễn phí", "Dành cho học sinh mới"],
  ["Lớp 1 – 12", "Đề theo lớp con đang học"],
  ["45 – 60 phút", "Thời gian làm bài"],
  ["3 ngày", "Có kết quả và nhận xét"],
];

// Dải số liệu tóm tắt ngay dưới tiêu đề trang.
export function TestSummary() {
  return (
    <div className="test-summary">
      <ul className="wrap">
        {stats.map(([value, label]) => (
          <li key={value}>
            <b>{value}</b>
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
