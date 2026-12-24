"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { Card, CardKind } from "@/lib/cards";
import { responsive, SIZES } from "@/lib/images";
import { Pager } from "@/components/sections/Pager";

// Danh sách thẻ chia trang. Trang đầu có sẵn trong HTML, các trang sau hỏi máy chủ khi bấm.
// Số trang nằm trên địa chỉ (?trang=2) nên tải lại hoặc gửi link vẫn mở đúng trang.
// Nếu initial đã chứa đủ mọi thẻ (danh sách ngắn, bản xem thử tĩnh) thì chia trang tại chỗ.
export function PagedCards({
  kind,
  facet = "",
  initial,
  total,
  perPage,
  label,
}: {
  kind: CardKind;
  facet?: string;
  initial: Card[];
  total: number;
  perPage: number;
  label: string;
}) {
  const local = initial.length >= total;
  const pages = Math.max(1, Math.ceil(total / perPage));
  const [page, setPage] = useState(1);
  const [fetched, setFetched] = useState<Record<number, Card[]>>({});
  const [failed, setFailed] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  const cut = (n: number) => initial.slice((n - 1) * perPage, n * perPage);
  const items = local || page === 1 ? cut(page) : fetched[page];
  useEffect(() => {
    const n = Math.trunc(
      Number(new URLSearchParams(location.search).get("trang")),
    );
    if (n > 1) setPage(Math.min(n, pages));
  }, [pages]);
  useEffect(() => {
    if (local || page === 1 || fetched[page]) return;
    let stale = false;
    setFailed(false);
    fetch(
      `/api/danh-sach/?kind=${kind}&facet=${encodeURIComponent(facet)}&page=${page}`,
    )
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => !stale && setFetched((f) => ({ ...f, [page]: d.items })))
      .catch(() => !stale && setFailed(true));
    return () => {
      stale = true;
    };
  }, [page, local, kind, facet, fetched]);
  function go(n: number) {
    setPage(n);
    const url = new URL(location.href);
    if (n > 1) url.searchParams.set("trang", String(n));
    else url.searchParams.delete("trang");
    history.replaceState(null, "", url);
    top.current?.scrollIntoView({ block: "start" });
  }
  const person = kind === "teachers";
  return (
    <>
      <div
        ref={top}
        className={person ? "faculty" : "stories"}
        aria-busy={!items && !failed}
      >
        {(items ?? []).map((p) => (
          <Link href={p.href} key={p.href}>
            <img
              loading="lazy"
              width={person ? 620 : 618}
              height={person ? 620 : 412}
              alt={person ? "Ảnh " + p.title : ""}
              src={p.photo}
              {...responsive(p.photo, person ? SIZES.person : SIZES.card)}
            />
            {!person && (
              <div className="meta">
                <strong>{p.tag}</strong> <span>{p.date}</span>
              </div>
            )}
            <h3>{p.title}</h3>
            <p>{p.summary}</p>
          </Link>
        ))}
        {!items && (
          <p className="paged-status">
            {failed
              ? "Không tải được trang này. Vui lòng thử lại."
              : "Đang tải…"}
          </p>
        )}
      </div>
      <Pager page={page} pages={pages} onGo={go} label={label} />
    </>
  );
}
