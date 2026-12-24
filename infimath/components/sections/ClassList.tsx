import { CalendarDays, Clock, MonitorPlay, School } from "lucide-react";
import { formats } from "@/lib/content";
import { find, list } from "@/lib/records";
import { Register } from "@/components/layout/RegisterButton";
import { Sample } from "@/components/sections/Sample";

// Lịch học trong năm của một lớp.
export function ClassList({ grade }: { grade: number }) {
  const schedules = list("schedules", {
    facet: String(grade),
    limit: 200,
  }).items;
  return (
    <div>
      {schedules.map((s) => {
        const teacher = find("teachers", s.teacher);
        return (
          <div className="class-row" key={s.code}>
            <div>
              <strong>{s.name}</strong>
              <p>
                Mã lớp {s.code}
                {teacher && " · " + teacher.name}
              </p>
            </div>
            <div>
              <strong>{s.days}</strong>
              <p>
                <Clock />
                {s.time}
              </p>
            </div>
            <div>
              <strong>
                {s.mode === formats[0] ? <School /> : <MonitorPlay />}
                {s.mode}
              </strong>
              <p>
                <CalendarDays />
                Khai giảng {s.start}
              </p>
            </div>
            <Register code={s.code} className="btn outline-btn">
              Đăng ký
            </Register>
          </div>
        );
      })}
      <Sample>Lịch học và ngày khai giảng minh họa.</Sample>
    </div>
  );
}
