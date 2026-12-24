import { getContent } from "@/lib/store";
import { Sample } from "@/components/sections/Sample";

// Lịch các đợt test: mỗi đợt một ô ngày kiểu tờ lịch.
export async function TestSessions() {
  const { testSessions } = await getContent();
  return (
    <section>
      <h2>Các đợt test sắp tới</h2>
      <ul className="test-dates">
        {testSessions.map((s) => {
          const [date, time] = s.split(" · ");
          const [weekday, day] = date.split(", ");
          const [d, m, y] = day.split("/");
          return (
            <li key={s}>
              <span className="cal">
                <small>Tháng {Number(m)}</small>
                <b>{d}</b>
              </span>
              <span>
                <b>
                  {weekday}, {d}/{m}/{y}
                </b>
                <small>{time}</small>
              </span>
            </li>
          );
        })}
      </ul>
      <Sample>Lịch test minh họa.</Sample>
    </section>
  );
}
