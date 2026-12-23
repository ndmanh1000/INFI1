import { Suspense } from "react";
import { Intro, Banner } from "@/components/Blocks";
import { Schedule } from "@/components/Catalog";
export const metadata = { title: "Lịch khai giảng" };
export default function Page() {
  return (
    <>
      <Intro
        title="Lịch khai giảng"
        desc="Chọn khối lớp và hình thức học để xem giờ học, ngày khai giảng."
      />
      <div className="wrap section">
        <Suspense fallback={<p>Đang tải lịch học…</p>}>
          <Schedule />
        </Suspense>
      </div>
      <Banner />
    </>
  );
}
