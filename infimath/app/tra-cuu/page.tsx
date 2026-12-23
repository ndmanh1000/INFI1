import { Intro } from "@/components/Blocks";
import { Lookup } from "@/components/Registration";
export const metadata = { title: "Tra cứu đăng ký" };
export default function Page() {
  return (
    <>
      <Intro
        title="Tra cứu đăng ký"
        desc="Nhập mã được cấp sau khi điền phiếu tư vấn để kiểm tra trạng thái."
      />
      <div className="wrap section">
        <Lookup />
      </div>
    </>
  );
}
