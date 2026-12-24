// Hình vector trang trí theo chủ đề Toán, đặt chìm sau nội dung của một khối.
// Khối cha cần có class "decor". v chọn một trong ba cách bố trí.
export function Shapes({ v = 0 }: { v?: 0 | 1 | 2 }) {
  return (
    <div className={"shapes s" + v} aria-hidden="true">
      <svg className="sh loop" viewBox="0 0 60 60">
        <circle
          cx="30"
          cy="30"
          r="25"
          fill="none"
          stroke="currentColor"
          strokeWidth="5"
        />
      </svg>
      <svg className="sh tri" viewBox="0 0 60 60">
        <path
          d="M30 7 55 51H5Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinejoin="round"
        />
      </svg>
      <svg className="sh plus" viewBox="0 0 40 40">
        <path
          d="M20 5v30M5 20h30"
          stroke="currentColor"
          strokeWidth="7"
          strokeLinecap="round"
        />
      </svg>
      <svg className="sh squiggle" viewBox="0 0 124 30">
        <path
          d="M4 15q14-22 29 0t29 0 29 0 29 0"
          fill="none"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
      <svg className="sh dots" viewBox="0 0 80 80">
        {Array.from({ length: 16 }, (_, i) => (
          <circle
            key={i}
            cx={10 + (i % 4) * 20}
            cy={10 + Math.floor(i / 4) * 20}
            r="3.2"
            fill="currentColor"
          />
        ))}
      </svg>
      <svg className="sh protractor" viewBox="0 0 90 50">
        <path
          d="M5 45a40 40 0 0 1 80 0Z M45 45V31 M45 45l-24-24 M45 45l24-24"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
      <span className="sh sym one">π</span>
      <span className="sh sym two">∑</span>
      <span className="sh sym three">√x</span>
    </div>
  );
}
