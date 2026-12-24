import { Intro } from "@/components/sections/Intro";
import { Teachers } from "@/components/sections/Teachers";
import { Banner } from "@/components/sections/Banner";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta({
  title: "Đội ngũ giáo viên",
  description:
    "Đội ngũ giáo viên Toán trực tiếp đứng lớp tại INFIMATH. Xem hồ sơ, chuyên môn và các lớp từng thầy cô đang dạy.",
  path: "/giao-vien/",
});
export default function Page() {
  return (
    <>
      <Intro
        photo={5}
        title="Đội ngũ giáo viên"
        desc="Thầy cô trực tiếp đứng lớp tại INFIMATH. Chọn một thầy cô để xem thông tin chi tiết."
      />
      <div className="wrap section">
        <Teachers />
      </div>
      <Banner />
    </>
  );
}
