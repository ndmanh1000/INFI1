import { Intro } from "@/components/Blocks";
import { Registration } from "@/components/Registration";
import { site } from "@/lib/content";
export const metadata = { title: "Liên hệ" };
export default function Page() {
  return (
    <>
      <Intro title="Liên hệ với INFIMATH" />
      <div className="wrap section contact">
        <div>
          <h2>Đăng ký tư vấn</h2>
          <p className="mt-4">
            Phụ huynh hãy cho biết khối lớp và mục tiêu của con để thầy cô gợi ý
            chương trình học phù hợp.
          </p>
          {site.phone && (
            <a className="text-link block mt-3" href={"tel:" + site.phone}>
              {site.phone}
            </a>
          )}
          {site.email && (
            <a className="text-link block mt-3" href={"mailto:" + site.email}>
              {site.email}
            </a>
          )}
          {site.address && <p>{site.address}</p>}
          <img
            width={618}
            height={412}
            className="mt-7 rounded-2xl"
            src="/images/campus/6.webp"
            alt="Học sinh cùng xem lại bài tập trên lớp"
          />
        </div>
        <Registration />
      </div>
    </>
  );
}
