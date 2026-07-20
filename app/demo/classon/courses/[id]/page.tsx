import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CourseView } from "../../_components/course-view";
import { COURSES, getCourse } from "../../_components/data";

export const dynamicParams = false;

export function generateStaticParams() {
  return COURSES.map((c) => ({ id: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const c = getCourse(id);
  if (!c) return {};
  return { title: `${c.title} — ClassOn`, description: c.summary, robots: { index: false } };
}

export default async function CoursePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const course = getCourse(id);
  if (!course) notFound();

  return (
    <main className="mx-auto max-w-6xl px-5 py-10 md:px-6 md:py-14">
      <CourseView course={course} />
    </main>
  );
}
