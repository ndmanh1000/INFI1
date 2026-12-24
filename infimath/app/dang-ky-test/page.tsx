import { Intro } from "@/components/sections/Intro";
import { Registration } from "@/components/forms/Registration";
import { TestSummary } from "@/components/test/TestSummary";
import { TestFacts } from "@/components/test/TestFacts";
import { TestSessions } from "@/components/test/TestSessions";
import { TestProcess } from "@/components/test/TestProcess";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta({
  title: "Đăng ký test năng lực",
  description:
    "Đăng ký bài test năng lực Toán đầu vào miễn phí tại INFIMATH để thầy cô xếp lớp và gợi ý lộ trình học phù hợp với con.",
  path: "/dang-ky-test/",
});
export default function Page() {
  return (
    <>
      <Intro
        photo={3}
        title="Đăng ký test năng lực"
        desc="Bài test đầu vào miễn phí dành cho học sinh mới, giúp thầy cô xếp lớp và gợi ý lộ trình phù hợp."
      />
      <TestSummary />
      <div className="wrap section test-main">
        <div className="test-info">
          <TestFacts />
          <TestSessions />
        </div>
        <div className="form-box" id="phieu">
          <h2>Phiếu đăng ký</h2>
          <p className="test-form-note">
            Điền phiếu, trung tâm sẽ gọi lại để xác nhận lịch test.
          </p>
          <Registration kind="test" />
        </div>
      </div>
      <TestProcess />
    </>
  );
}
