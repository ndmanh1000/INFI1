import Link from "next/link";
import { ArrowRight } from "lucide-react";

// Tiêu đề mục căn trái, có thể kèm một đường dẫn "xem tất cả" ở bên phải.
export function SectionHead({
  title,
  sub,
  link,
}: {
  title: string;
  sub?: string;
  link?: string[];
}) {
  return (
    <div className="section-head">
      <div>
        <h2>{title}</h2>
        {sub && <p>{sub}</p>}
      </div>
      {link && (
        <Link className="more" href={link[1]}>
          {link[0]}
          <ArrowRight size={18} />
        </Link>
      )}
    </div>
  );
}
