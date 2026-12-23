import { Intro, Stories, Banner } from "@/components/Blocks";
export const metadata = { title: "Tin tức" };
export default function Page() {
  return (
    <>
      <Intro
        title="Tin tức và góc học tập"
        desc="Thông tin tuyển sinh, cách học Toán và những gợi ý dành cho phụ huynh."
      />
      <div className="wrap section">
        <Stories all />
      </div>
      <Banner />
    </>
  );
}
