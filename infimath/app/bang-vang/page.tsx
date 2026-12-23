import { Intro, Banner } from "@/components/Blocks";
import { Honors } from "@/components/Catalog";
export const metadata = { title: "Bảng vàng" };
export default function Page() {
  return (
    <>
      <Intro
        title="Bảng vàng"
        desc="Vinh danh những học sinh có kết quả nổi bật trong các kỳ thi Toán."
      />
      <div className="wrap section">
        <Honors />
      </div>
      <Banner />
    </>
  );
}
