import { Intro, Banner } from "@/components/Blocks";
import { Library } from "@/components/Catalog";
export const metadata = { title: "Thư viện tài liệu" };
export default function Page() {
  return (
    <>
      <Intro
        title="Thư viện tài liệu"
        desc="Mỗi phiếu có 5 bài tập và lời giải ở trang sau. Tải miễn phí để luyện tập tại nhà."
      />
      <div className="wrap section">
        <Library />
      </div>
      <Banner />
    </>
  );
}
