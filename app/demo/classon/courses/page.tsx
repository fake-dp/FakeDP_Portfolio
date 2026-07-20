import type { Metadata } from "next";
import { CourseSearch } from "../_components/course-search";

export const metadata: Metadata = {
  title: "전체 강의 — ClassOn",
  description: "개발·디자인·데이터·생산성·영상 강의를 검색하고 골라보세요.",
  robots: { index: false },
};

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;

  return (
    <main className="mx-auto max-w-6xl px-5 py-10 md:px-6 md:py-14">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-[#16161D] md:text-4xl">전체 강의</h1>
        <p className="mt-2 text-[#8A8A99]">검색·카테고리·정렬로 나에게 맞는 강의를 찾아보세요.</p>
      </header>
      <CourseSearch initialQuery={q ?? ""} />
    </main>
  );
}
