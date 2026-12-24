"use client";
import { useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { levels, levelOf } from "@/lib/content";
import { DOCS_PER_PAGE, documentKinds, type Doc } from "@/lib/documents";
import { norm } from "@/lib/menu";
import { DocumentRow } from "@/components/library/DocumentRow";
import { Pager } from "@/components/sections/Pager";
import { DocumentViewer } from "@/components/library/DocumentViewer";

type Item = Doc & { id?: number };
type Page = { key: string; items: Item[]; total: number };

// Kho tài liệu: tìm theo tên, lọc theo loại và theo lớp, chia trang. level giới hạn trong một cấp học.
// initial là các tài liệu đầu tiên, total là tổng số. Nếu initial đã đủ hết thì lọc ngay trên trình duyệt,
// còn kho lớn thì mỗi lần lọc hoặc chuyển trang hỏi máy chủ (/api/tai-lieu/).
export function DocumentBrowser({
  initial,
  total,
  level = "",
}: {
  initial: Item[];
  total: number;
  level?: string;
}) {
  const local = initial.length >= total;
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState("");
  const [grade, setGrade] = useState(0);
  const [page, setPage] = useState(1);
  const [remote, setRemote] = useState<Page | null>(null);
  const [failed, setFailed] = useState(false);
  const [viewing, view] = useState<Doc | null>(null);
  const top = useRef<HTMLDivElement>(null);
  const shown = levels.filter((l) => !level || l.slug === level);
  const grades = shown.flatMap((l) => l.grades);
  const filtered = Boolean(query || kind || grade);
  // Đổi bộ lọc thì quay về trang đầu.
  const change =
    <T,>(set: (v: T) => void) =>
    (v: T) => {
      set(v);
      setPage(1);
    };
  const words = norm(query).split(/\s+/).filter(Boolean);
  const matches = local
    ? initial.filter((d) => {
        const text = norm(d.title + " " + d.kind + " toán lớp " + d.grade);
        return (
          (!kind || d.kind === kind) &&
          (!grade || d.grade === grade) &&
          words.every((w) => text.includes(w))
        );
      })
    : [];
  const asked = !local && (filtered || page > 1);
  const key = [level, grade || "", kind, query.trim(), page].join("|");
  useEffect(() => {
    if (!asked) return;
    setFailed(false);
    const control = new AbortController();
    // Chờ người dùng ngừng gõ một chút rồi mới hỏi máy chủ.
    const timer = setTimeout(() => {
      const [lv, g, k, q, p] = key.split("|");
      const params = new URLSearchParams({
        level: lv,
        grade: g,
        kind: k,
        q,
        page: p,
      });
      fetch("/api/tai-lieu/?" + params, { signal: control.signal })
        .then((r) => (r.ok ? r.json() : Promise.reject()))
        .then((d) => setRemote({ key, items: d.items, total: d.total }))
        .catch((e) => e?.name !== "AbortError" && setFailed(true));
    }, 250);
    return () => {
      clearTimeout(timer);
      control.abort();
    };
  }, [asked, key]);
  const ready = !asked || remote?.key === key;
  const count = local ? matches.length : asked ? (remote?.total ?? 0) : total;
  const found: Item[] = local
    ? matches.slice((page - 1) * DOCS_PER_PAGE, page * DOCS_PER_PAGE)
    : asked
      ? ready
        ? remote!.items
        : []
      : initial.slice(0, DOCS_PER_PAGE);
  function reset() {
    setQuery("");
    setKind("");
    setGrade(0);
    setPage(1);
  }
  function go(n: number) {
    setPage(n);
    top.current?.scrollIntoView({ block: "start" });
  }
  return (
    <div className="docs" ref={top}>
      <div className="doc-tools">
        <label className="doc-search">
          <span className="sr-only">Tìm tài liệu</span>
          <Search size={20} />
          <input
            type="search"
            value={query}
            onChange={(e) => change(setQuery)(e.target.value)}
            placeholder="Tìm tài liệu, ví dụ: phân số, đề lớp 9…"
          />
          {query && (
            <button
              type="button"
              onClick={() => change(setQuery)("")}
              aria-label="Xóa từ khóa"
            >
              <X size={18} />
            </button>
          )}
        </label>
        <div className="doc-kinds" role="group" aria-label="Loại tài liệu">
          {["", ...documentKinds].map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={kind === k}
              onClick={() => change(setKind)(k)}
            >
              {k || "Tất cả"}
            </button>
          ))}
        </div>
      </div>
      <div className="doc-grades" role="group" aria-label="Khối lớp">
        <button
          type="button"
          aria-pressed={!grade}
          onClick={() => change(setGrade)(0)}
        >
          Mọi lớp
        </button>
        {grades.map((g) => (
          <button
            key={g}
            type="button"
            aria-pressed={grade === g}
            onClick={() => change(setGrade)(grade === g ? 0 : g)}
          >
            Lớp {g}
          </button>
        ))}
      </div>
      <p className="doc-count" role="status">
        {failed
          ? "Không tải được danh sách. Vui lòng thử lại."
          : !ready
            ? "Đang tìm…"
            : count
              ? count + " tài liệu"
              : "Không tìm thấy tài liệu phù hợp."}
        {filtered && (
          <button type="button" className="text-link" onClick={reset}>
            Xóa bộ lọc
          </button>
        )}
      </p>
      {grades
        .filter((g) => found.some((d) => d.grade === g))
        .map((g) => (
          <section key={g} className="doc-group">
            <h3>
              Lớp {g}
              <small>{levelOf(g)?.title}</small>
            </h3>
            <ul>
              {found
                .filter((d) => d.grade === g)
                .map((d) => (
                  <DocumentRow
                    key={d.id ?? d.url}
                    doc={d}
                    onView={() => view(d)}
                  />
                ))}
            </ul>
          </section>
        ))}
      <Pager
        page={page}
        pages={Math.ceil(count / DOCS_PER_PAGE)}
        onGo={go}
        label="tài liệu"
      />
      <DocumentViewer doc={viewing} onClose={() => view(null)} />
    </div>
  );
}
