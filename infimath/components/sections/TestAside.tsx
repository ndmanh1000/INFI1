import Link from "next/link";
import { ClipboardCheck } from "lucide-react";
import { getContent } from "@/lib/store";
import { Sample } from "@/components/sections/Sample";

// Cột bên: các đợt test năng lực sắp tới.
export async function TestAside() {
  const { testSessions } = await getContent();
  return (
    <aside className="test-aside">
      <p className="eyebrow">
        <span className="kicker-line" />
        Test năng lực đầu vào
      </p>
      <h3>Học sinh mới làm bài test để được xếp lớp phù hợp</h3>
      <ul>
        {testSessions.slice(0, 3).map((s) => {
          const [date, time] = s.split(" · ");
          return (
            <li key={s}>
              <b>{date}</b>
              <span>{time}</span>
            </li>
          );
        })}
      </ul>
      <Link href="/dang-ky-test/" className="btn primary">
        <ClipboardCheck size={18} />
        Đăng ký test
      </Link>
      <Sample>Lịch test minh họa.</Sample>
    </aside>
  );
}
