import Link from "next/link";
import { Intro } from "@/components/sections/Intro";
import { pageMeta } from "@/lib/seo";
import { getContent } from "@/lib/store";

export const metadata = pageMeta({
  title: "Chính sách bảo mật",
  description:
    "INFIMATH thu thập thông tin gì qua website, dùng vào việc gì, lưu ở đâu và phụ huynh yêu cầu xem, sửa, xóa thông tin bằng cách nào.",
  path: "/chinh-sach-bao-mat/",
});

// Mô tả đúng cách website này đang xử lý dữ liệu. Sửa nội dung ở đây nếu quy trình của trung tâm thay đổi.
export default async function Page() {
  const { site } = await getContent();
  return (
    <>
      <Intro
        title="Chính sách bảo mật"
        desc="Cách INFIMATH thu thập, sử dụng và bảo vệ thông tin phụ huynh gửi qua website."
      />
      <article className="article wrap section">
        <div>
          <h2>Thông tin chúng tôi thu thập</h2>
          <p>
            Website chỉ thu thập thông tin do phụ huynh tự điền vào phiếu đăng
            ký tư vấn hoặc phiếu đăng ký test năng lực: họ tên phụ huynh, số
            điện thoại, khối lớp, hình thức học, lớp quan tâm, lời nhắn, và với
            phiếu đăng ký test là họ tên học sinh cùng đợt test đã chọn.
          </p>
          <p>
            Website không yêu cầu tạo tài khoản, không thu thập thông tin thanh
            toán và không dùng cookie theo dõi hay quảng cáo.
          </p>
        </div>
        <div>
          <h2>Mục đích sử dụng</h2>
          <p>
            Thông tin chỉ được dùng để liên hệ tư vấn lớp học, xác nhận lịch
            test và xếp lớp cho học sinh. INFIMATH không bán, không trao đổi và
            không chuyển thông tin này cho bên thứ ba vì mục đích quảng cáo.
          </p>
        </div>
        <div>
          <h2>Lưu trữ và bảo vệ</h2>
          <p>
            Phiếu đăng ký được lưu trên máy chủ của website. Chỉ nhân viên phụ
            trách tuyển sinh của INFIMATH, sau khi đăng nhập trang quản trị, mới
            xem được họ tên và số điện thoại.
          </p>
          <p>
            Sau khi gửi phiếu, phụ huynh nhận một mã đăng ký. Trang{" "}
            <Link className="underline" href="/tra-cuu/">
              Tra cứu đăng ký
            </Link>{" "}
            chỉ hiển thị trạng thái xử lý, khối lớp, hình thức và mã lớp, không
            hiển thị họ tên hay số điện thoại.
          </p>
        </div>
        <div>
          <h2>Quyền của phụ huynh</h2>
          <p>
            Phụ huynh có thể yêu cầu xem, chỉnh sửa hoặc xóa thông tin đã gửi,
            hoặc rút lại sự đồng ý cho phép liên hệ, bất cứ lúc nào. INFIMATH sẽ
            xóa phiếu đăng ký khỏi hệ thống sau khi nhận được yêu cầu.
          </p>
        </div>
        <div>
          <h2>Liên hệ</h2>
          <p>
            Mọi yêu cầu về thông tin cá nhân xin gửi tới INFIMATH
            {site.phone && <> qua số điện thoại {site.phone}</>}
            {site.email && <>, email {site.email}</>} hoặc tại{" "}
            <Link className="underline" href="/lien-he/">
              trang Liên hệ
            </Link>
            .
          </p>
        </div>
      </article>
    </>
  );
}
