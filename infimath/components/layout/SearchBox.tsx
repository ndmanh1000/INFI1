"use client";
import { useEffect, useState } from "react";
import { localDemo } from "@/lib/enrollment";
import { norm, staticSearch, type SearchItem } from "@/lib/menu";

// Ô tìm kiếm trong hộp thoại.
export function SearchBox({ close }: { close: () => void }) {
  const [term, set] = useState("");
  const [found, setFound] = useState<{ term: string; items: SearchItem[] }>({
    term: "",
    items: [],
  });
  const q = term.trim();
  // Các trang cố định lọc ngay tại chỗ, bài viết và giáo viên thì hỏi máy chủ sau khi ngừng gõ.
  useEffect(() => {
    if (q.length < 2 || localDemo) return;
    const control = new AbortController();
    const timer = setTimeout(() => {
      fetch("/api/tim-kiem/?q=" + encodeURIComponent(q), {
        signal: control.signal,
      })
        .then((r) => (r.ok ? r.json() : Promise.reject()))
        .then((d) => setFound({ term: q, items: d.items }))
        .catch(() => {});
    }, 250);
    return () => {
      clearTimeout(timer);
      control.abort();
    };
  }, [q]);
  const filtered = q
    ? [
        ...staticSearch.filter((x) =>
          norm(x.title + " " + x.type).includes(norm(q)),
        ),
        ...(found.term === q ? found.items : []),
      ]
    : staticSearch.slice(0, 5);
  return (
    <div>
      <label className="block">
        Nhập từ khóa
        <input
          autoFocus
          autoComplete="off"
          type="search"
          placeholder="Lớp học, bài viết, giáo viên…"
          value={term}
          onChange={(e) => set(e.target.value)}
        />
      </label>
      <div className="mt-5 max-h-[48vh] overflow-auto">
        {!filtered.length ? (
          <p>Chưa có kết quả. Thử tìm “lớp 6” hoặc “phân số”.</p>
        ) : (
          filtered.map((p) => (
            <a
              key={p.url}
              href={p.url}
              onClick={close}
              className="flex items-center justify-between gap-3 border-b border-slate-100 py-3 hover:text-jade font-semibold"
            >
              {p.title}
              <small className="text-slate-500 whitespace-nowrap font-normal">
                {p.type}
              </small>
            </a>
          ))
        )}
      </div>
    </div>
  );
}
