import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cards, perPage, type Card, type CardKind } from "@/lib/cards";
import { localDemo } from "@/lib/enrollment";
import { responsive, SIZES } from "@/lib/images";
import { PagedCards } from "@/components/sections/PagedCards";

// grid: lưới ảnh cho trang danh sách. feature: một bài lớn kèm danh sách bài nhỏ.
// list: danh sách dòng có cột ngày, không ảnh.
type Variant = "grid" | "feature" | "list";
function Thumb({ p, lazy = true }: { p: Card; lazy?: boolean }) {
  return (
    <img
      loading={lazy ? "lazy" : undefined}
      width={618}
      height={412}
      alt=""
      src={p.photo}
      {...responsive(p.photo, SIZES.card)}
    />
  );
}
function Cards({
  items,
  empty,
  variant = "grid",
}: {
  items: Card[];
  empty: string;
  variant?: Variant;
}) {
  if (!items.length) return <p>{empty}</p>;
  if (variant === "list")
    return (
      <div className="news-list">
        {items.map((p) => {
          const [day, month, year] = p.date.split("/");
          return (
            <Link href={p.href} key={p.href} className="news-row">
              <time>
                <b>{day}</b>
                Th{month}/{year}
              </time>
              <div>
                <strong>{p.tag}</strong>
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
              </div>
              <ArrowRight size={22} />
            </Link>
          );
        })}
      </div>
    );
  if (variant === "feature") {
    const [first, ...rest] = items;
    return (
      <div className="feature">
        <Link href={first.href} className="feature-main">
          <Thumb p={first} />
          <div className="meta">
            <strong>{first.tag}</strong> <span>{first.date}</span>
          </div>
          <h3>{first.title}</h3>
          <p>{first.summary}</p>
        </Link>
        <div className="feature-side">
          {rest.map((p) => (
            <Link href={p.href} key={p.href}>
              <div>
                <div className="meta">
                  <strong>{p.tag}</strong> <span>{p.date}</span>
                </div>
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
              </div>
              <Thumb p={p} />
            </Link>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="stories">
      {items.map((p) => (
        <Link href={p.href} key={p.href}>
          <Thumb p={p} />
          <div className="meta">
            <strong>{p.tag}</strong> <span>{p.date}</span>
          </div>
          <h3>{p.title}</h3>
          <p>{p.summary}</p>
        </Link>
      ))}
    </div>
  );
}
// Danh sách đầy đủ (không có limit) thì chia trang, trang sau lấy từ máy chủ khi bấm.
function Feed({
  kind,
  facet,
  limit,
  variant,
  empty,
}: {
  kind: CardKind;
  facet?: string;
  limit?: number;
  variant?: Variant;
  empty: string;
}) {
  const size = limit ?? (localDemo ? 5000 : perPage[kind]);
  const { items, total } = cards(kind, { facet, limit: size });
  if (limit || !items.length)
    return <Cards items={items} variant={variant} empty={empty} />;
  return (
    <PagedCards
      kind={kind}
      facet={facet}
      initial={items}
      total={total}
      perPage={perPage[kind]}
      label="bài viết"
    />
  );
}
// Danh sách tin tức, lọc theo chuyên mục nếu có.
export function Stories({
  category,
  limit,
  variant,
}: {
  category?: string;
  limit?: number;
  variant?: Variant;
}) {
  return (
    <Feed
      kind="posts"
      facet={category}
      limit={limit}
      variant={variant}
      empty="Chuyên mục chưa có bài viết."
    />
  );
}
// Danh sách bài viết thư viện kiến thức, lọc theo cấp học nếu có.
export function Lessons({
  level,
  limit,
  variant,
}: {
  level?: string;
  limit?: number;
  variant?: Variant;
}) {
  return (
    <Feed
      kind="library"
      facet={level}
      limit={limit}
      variant={variant}
      empty="Mục này chưa có bài viết."
    />
  );
}
