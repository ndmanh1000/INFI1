import { Suspense } from "react";
import { courses, teachers } from "@/lib/content";
import { Intro, SectionHead } from "@/components/Blocks";
import { Schedule } from "@/components/Catalog";
import { Check } from "lucide-react";
import { notFound } from "next/navigation";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return courses.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return { title: courses.find((c) => c.slug === slug)?.title };
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const c = courses.find((item) => item.slug === slug);
  if (!c) notFound();
  return (
    <>
      <Intro
        title={c.title}
        desc={c.range + " · " + c.weeks + " tuần · 2 buổi/tuần"}
      />
      <div className="wrap section">
        <div className="course-detail">
          <div
            style={{ background: c.bg }}
            className="rounded-3xl grid place-items-center p-8"
          >
            <img
              width={290}
              height={290}
              src={"/images/object-" + c.icon + ".webp"}
              alt=""
            />
          </div>
          <div>
            <h2>Nội dung chương trình</h2>
            <p className="mt-4">{c.outline}</p>
            <ul className="my-6 space-y-3">
              {c.topics.map((line) => (
                <li key={line} className="flex items-start gap-3">
                  <Check className="mt-1 text-teal-700 shrink-0" size={18} />
                  {line}
                </li>
              ))}
            </ul>
            <a href="/gioi-thieu/#giao-vien" className="text-link">
              Giáo viên · {teachers[c.teacher].name}
            </a>
          </div>
        </div>
        <div className="mt-16">
          <SectionHead title="Lịch khai giảng" />
          <Suspense fallback={<p>Đang tải lịch học…</p>}>
            <Schedule slug={c.slug} />
          </Suspense>
        </div>
      </div>
    </>
  );
}
