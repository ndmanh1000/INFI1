"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Các số trang cần hiện: trang đầu, trang cuối, trang hiện tại và hai bên, còn lại thay bằng dấu …
function numbers(page: number, total: number) {
  const out: number[] = [];
  for (let n = 1; n <= total; n++)
    if (n === 1 || n === total || Math.abs(n - page) <= 1) out.push(n);
    else if (out.at(-1) !== 0) out.push(0);
  return out;
}

// Dãy nút chuyển trang. Ẩn khi chỉ có một trang.
export function Pager({
  page,
  pages,
  onGo,
  label,
}: {
  page: number;
  pages: number;
  onGo: (page: number) => void;
  label: string;
}) {
  if (pages <= 1) return null;
  return (
    <nav className="pager" aria-label={"Phân trang " + label}>
      <button
        type="button"
        disabled={page === 1}
        onClick={() => onGo(page - 1)}
        aria-label="Trang trước"
      >
        <ChevronLeft size={18} />
      </button>
      {numbers(page, pages).map((n, i) =>
        n ? (
          <button
            key={n}
            type="button"
            aria-current={n === page ? "page" : undefined}
            aria-label={"Trang " + n}
            onClick={() => onGo(n)}
          >
            {n}
          </button>
        ) : (
          <span key={"gap" + i}>…</span>
        ),
      )}
      <button
        type="button"
        disabled={page === pages}
        onClick={() => onGo(page + 1)}
        aria-label="Trang sau"
      >
        <ChevronRight size={18} />
      </button>
    </nav>
  );
}
