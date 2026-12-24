import { Clock, Mail, MapPin, PhoneCall } from "lucide-react";
import { Intro } from "@/components/sections/Intro";
import { Sample } from "@/components/sections/Sample";
import { Registration } from "@/components/forms/Registration";
import { getContent } from "@/lib/store";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta({
  title: "Liên hệ",
  description:
    "Liên hệ INFIMATH: địa chỉ, số điện thoại, giờ làm việc và phiếu đăng ký tư vấn lớp Toán cho con.",
  path: "/lien-he/",
});
export default async function Page() {
  const { site } = await getContent();
  return (
    <>
      <Intro
        photo={1}
        title="Liên hệ"
        desc="Gọi điện, nhắn tin hoặc để lại thông tin, INFIMATH sẽ liên hệ lại với phụ huynh."
      />
      <div className="wrap section contact">
        <div>
          <h2>Thông tin liên hệ</h2>
          <ul className="facts">
            {site.address && (
              <li>
                <MapPin />
                <span>
                  <b>Địa chỉ</b>
                  {site.address}
                </span>
              </li>
            )}
            {site.phone && (
              <li>
                <PhoneCall />
                <span>
                  <b>Điện thoại</b>
                  <a href={"tel:" + site.phone.replace(/\s/g, "")}>
                    {site.phone}
                  </a>
                </span>
              </li>
            )}
            {site.email && (
              <li>
                <Mail />
                <span>
                  <b>Email</b>
                  <a href={"mailto:" + site.email}>{site.email}</a>
                </span>
              </li>
            )}
            {site.hours && (
              <li>
                <Clock />
                <span>
                  <b>Giờ làm việc</b>
                  {site.hours}
                </span>
              </li>
            )}
          </ul>
          <Sample>Thông tin liên hệ và địa chỉ ở đây là dữ liệu mẫu.</Sample>
          {site.map ? (
            <iframe
              className="mt-7 w-full h-72 rounded-lg border-0"
              src={site.map}
              loading="lazy"
              title="Bản đồ đường đến INFIMATH"
            />
          ) : (
            <img
              width={618}
              height={412}
              className="mt-7 rounded-lg"
              src="/images/campus/6.webp"
              alt="Học sinh cùng xem lại bài tập trên lớp"
            />
          )}
        </div>
        <div className="form-box">
          <h2>Đăng ký nhận tư vấn</h2>
          <p className="mt-2 mb-6">
            Phụ huynh hãy cho biết khối lớp và mục tiêu của con để thầy cô gợi ý
            lớp học phù hợp.
          </p>
          <Registration />
        </div>
      </div>
    </>
  );
}
