import Link from "next/link";

// Dãy tab chuyển giữa các chuyên mục.
export function Tabs({ items, now }: { items: string[][]; now: string }) {
  return (
    <div className="tabs">
      {items.map(([label, url]) => (
        <Link
          key={url}
          href={url}
          className={url === now ? "btn primary" : "btn outline-btn"}
          aria-current={url === now ? "page" : undefined}
        >
          {label}
        </Link>
      ))}
    </div>
  );
}
