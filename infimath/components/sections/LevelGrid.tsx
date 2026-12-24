import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { levels, gradeUrl } from "@/lib/content";

// Ba cấp học trình bày thành ba cột kẻ dòng, không đóng khung.
export function LevelGrid() {
  return (
    <div className="level-grid">
      {levels.map((level) => (
        <div
          className="level"
          style={{ borderTopColor: level.tone }}
          key={level.slug}
        >
          <img
            src={"/images/object-" + level.icon + ".webp"}
            width={150}
            height={150}
            loading="lazy"
            alt=""
          />
          <p className="level-range" style={{ color: level.tone }}>
            {level.range}
          </p>
          <h3>
            <Link href={"/chuong-trinh-hoc/" + level.slug + "/"}>
              {level.title}
            </Link>
          </h3>
          <p>{level.outline}</p>
          <ul className="grade-links">
            {level.grades.map((g) => (
              <li key={g}>
                <Link href={gradeUrl(g)}>
                  Lớp {g}
                  <ArrowUpRight size={15} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
