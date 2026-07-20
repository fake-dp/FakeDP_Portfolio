import Link from "next/link";
import {
  Sparkles, Code2, Palette, BarChart3, Zap, Clapperboard, Star, ArrowRight, type LucideIcon,
} from "lucide-react";
import { MotionReveal } from "@/components/common/motion-reveal";
import { HeroSearch } from "./_components/hero-search";
import { CourseCard } from "./_components/course-card";
import { COURSES, CATEGORIES, CAT_ICON, HOME_STATS, PLATFORM_REVIEWS } from "./_components/data";

const BASE = "/demo/classon";
const CAT_ICONS: Record<string, LucideIcon> = { Code2, Palette, BarChart3, Zap, Clapperboard };

export default function ClassonHome() {
  const popular = [...COURSES].sort((a, b) => b.students - a.students).slice(0, 6);
  const cats = CATEGORIES.filter((c) => c.key !== "all");

  return (
    <main>
      {/* hero */}
      <section className="bg-gradient-to-br from-[#5B54E8] to-[#7A6CF0]">
        <div className="mx-auto max-w-6xl px-6 py-16 text-center md:py-24">
          <MotionReveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-sm font-medium text-white/90 backdrop-blur">
              <Sparkles className="size-4" /> 오늘 시작하는 나의 성장
            </span>
            <h1 className="mt-5 font-[family-name:var(--font-classon-display)] text-4xl font-bold leading-[1.15] text-white md:text-6xl">
              배우고 싶던 그것,
              <br />
              지금 클래스온에서.
            </h1>
            <p className="mx-auto mt-5 max-w-lg leading-relaxed text-white/80">
              개발·디자인·데이터·영상까지. 현업 전문가의 강의를 평생 소장하고 내 속도로 완주하세요.
            </p>
            <HeroSearch />
          </MotionReveal>
        </div>
      </section>

      {/* categories */}
      <section className="py-14 md:py-16">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-8">
            <h2 className="text-2xl font-bold text-[#16161D] md:text-3xl">카테고리로 찾기</h2>
          </MotionReveal>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {cats.map((c) => {
              const Icon = CAT_ICONS[CAT_ICON[c.key as keyof typeof CAT_ICON]] ?? Code2;
              return (
                <MotionReveal key={c.key}>
                  <Link
                    href={`${BASE}/courses`}
                    className="group flex flex-col items-center gap-3 rounded-2xl bg-white p-6 ring-1 ring-[#ECECF3] transition-shadow hover:shadow-[0_16px_36px_-22px_rgba(91,84,232,0.5)]"
                  >
                    <span className="grid size-12 place-items-center rounded-xl bg-[#ECEBFC] text-[#5B54E8] transition-colors group-hover:bg-[#5B54E8] group-hover:text-white">
                      <Icon className="size-6" />
                    </span>
                    <span className="text-sm font-medium text-[#16161D]">{c.label}</span>
                  </Link>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* popular courses */}
      <section className="border-y border-[#ECECF3] bg-white py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold text-[#16161D] md:text-3xl">지금 인기 강의</h2>
              <p className="mt-2 text-[#8A8A99]">수강생이 가장 많이 선택한 강의예요.</p>
            </div>
            <Link href={`${BASE}/courses`} className="hidden items-center gap-1 text-sm font-medium text-[#5B54E8] sm:flex">
              전체 강의 <ArrowRight className="size-4" />
            </Link>
          </MotionReveal>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {popular.map((c) => (
              <MotionReveal key={c.id}>
                <CourseCard c={c} />
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* stats */}
      <section className="py-14 md:py-16">
        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-6 px-6 md:grid-cols-4">
          {HOME_STATS.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-[family-name:var(--font-classon-display)] text-3xl font-bold text-[#5B54E8] md:text-4xl">{s.n}</p>
              <p className="mt-1 text-sm text-[#6B6B7B]">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* reviews */}
      <section className="border-t border-[#ECECF3] bg-white py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-10 text-center">
            <h2 className="text-2xl font-bold text-[#16161D] md:text-3xl">수강생들의 이야기</h2>
          </MotionReveal>
          <div className="grid gap-6 md:grid-cols-3">
            {PLATFORM_REVIEWS.map((r) => (
              <MotionReveal key={r.name}>
                <figure className="flex h-full flex-col rounded-2xl bg-[#F7F7FB] p-7">
                  <div className="flex gap-0.5 text-[#FFB020]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="size-4 fill-[#FFB020]" />
                    ))}
                  </div>
                  <blockquote className="mt-4 flex-1 leading-relaxed text-[#3A3A47]">“{r.body}”</blockquote>
                  <figcaption className="mt-5 text-sm text-[#8A8A99]">
                    <span className="font-medium text-[#16161D]">{r.name}</span> · {r.course}
                  </figcaption>
                </figure>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-16 md:py-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-br from-[#5B54E8] to-[#7A6CF0] px-6 py-14 text-center">
          <MotionReveal>
            <h2 className="font-[family-name:var(--font-classon-display)] text-3xl font-bold text-white md:text-4xl">
              오늘, 첫 강의를 시작해보세요
            </h2>
            <p className="mx-auto mt-4 max-w-md text-white/80">가입은 몇 초면 끝나요. 평생 소장으로 언제든 다시 볼 수 있어요.</p>
            <Link href={`${BASE}/signup`} className="mt-8 inline-block rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-[#5B54E8] transition-transform hover:-translate-y-0.5">
              무료로 시작하기
            </Link>
          </MotionReveal>
        </div>
      </section>
    </main>
  );
}
