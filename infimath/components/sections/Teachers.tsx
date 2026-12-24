import Link from "next/link";
import { cards, perPage } from "@/lib/cards";
import { localDemo } from "@/lib/enrollment";
import { PagedCards } from "@/components/sections/PagedCards";
import { Sample } from "@/components/sections/Sample";

// limit: chỉ hiện vài thầy cô đầu kèm link xem tất cả (trang chủ, Giới thiệu).
// Không có limit thì hiện đủ, chia 8 người mỗi trang.
export function Teachers({ limit }: { limit?: number }) {
  // Bản xem thử tĩnh không có API nên gửi hết về trình duyệt.
  const size = limit ?? (localDemo ? 5000 : perPage.teachers);
  const { items, total } = cards("teachers", { limit: size });
  return (
    <div>
      <PagedCards
        kind="teachers"
        initial={items}
        total={limit ? items.length : total}
        perPage={perPage.teachers}
        label="giáo viên"
      />
      {limit && total > limit && (
        <p className="center">
          <Link className="btn outline-btn" href="/giao-vien/">
            Xem tất cả {total} thầy cô
          </Link>
        </p>
      )}
      <Sample>Hình ảnh và hồ sơ giáo viên ở đây là dữ liệu minh họa.</Sample>
    </div>
  );
}
