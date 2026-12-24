import { Intro } from "@/components/sections/Intro";
import { Lookup } from "@/components/forms/Lookup";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta({
  title: "Tra cứu đăng ký",
  description:
    "Tra cứu trạng thái phiếu đăng ký tư vấn hoặc đăng ký test năng lực tại INFIMATH bằng mã đã được cấp.",
  path: "/tra-cuu/",
  index: false,
});
export default function Page() {
  return (
    <>
      <Intro
        photo={3}
        title="Tra cứu đăng ký"
        desc="Nhập mã được cấp sau khi điền phiếu tư vấn để kiểm tra trạng thái."
      />
      <div className="wrap section">
        <Lookup />
      </div>
    </>
  );
}
