import { Sparkles } from "lucide-react";
import { MotionReveal } from "@/components/common/motion-reveal";
import { Catalog } from "./_components/catalog";

export default function ClassonHome() {
  return (
    <main>
      {/* hero banner */}
      <section className="border-b border-[#ECECF3] bg-gradient-to-br from-[#5B54E8] to-[#7A6CF0]">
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
              개발·디자인·데이터·영상까지. 현업 전문가의 강의를 평생 소장하고,
              내 속도로 완주하세요.
            </p>
            <a
              href="#catalog"
              className="mt-8 inline-block rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-[#5B54E8] transition-transform hover:-translate-y-0.5"
            >
              강의 둘러보기
            </a>
          </MotionReveal>
        </div>
      </section>

      {/* catalog */}
      <section id="catalog" className="scroll-mt-16 py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-8">
            <h2 className="text-2xl font-bold text-[#16161D] md:text-3xl">지금 인기 강의</h2>
            <p className="mt-2 text-[#8A8A99]">카테고리를 골라 나에게 맞는 강의를 찾아보세요.</p>
          </MotionReveal>
          <Catalog />
        </div>
      </section>
    </main>
  );
}
