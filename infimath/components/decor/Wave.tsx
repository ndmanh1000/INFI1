// Đường lượn sóng nối hai khối. Màu lấy theo color của phần tử.
export function Wave({ className = "" }: { className?: string }) {
  return (
    <svg
      className={"wave " + className}
      viewBox="0 0 1440 54"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d="M0 30C180 4 330 52 560 34S930 2 1140 22s230 22 300 6v26H0Z"
      />
    </svg>
  );
}
