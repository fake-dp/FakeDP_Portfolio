import Image from "next/image";
import {
  Users, Target, Mic, Globe, CalendarCheck, LineChart, Star,
  MapPin, Clock, Phone, type LucideIcon,
} from "lucide-react";
import { MotionReveal } from "@/components/common/motion-reveal";
import { Curriculum } from "./_components/curriculum";
import { LevelTest } from "./_components/level-test";
import { LingoApply } from "./_components/lingo-apply";
import { LingoMap } from "./_components/lingo-map";
import { VALUES, TEACHERS, STATS, REVIEWS } from "./_components/data";

const ICONS: Record<string, LucideIcon> = {
  Users, Target, Mic, Globe, CalendarCheck, LineChart,
};

export default function LingoPage() {
  return (
    <main>
      {/* ── Hero ── */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 pb-16 pt-12 md:grid-cols-2 md:gap-12 md:pb-24 md:pt-16">
        <MotionReveal>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#FCE9E2] px-3.5 py-1.5 text-sm font-medium text-[#EE6A4D]">
            <Mic className="size-4" /> 스피킹 중심 영어 회화
          </span>
          <h1 className="mt-5 text-[40px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#22283B] md:text-6xl">
            영어가 입에서
            <br />
            <span className="text-[#EE6A4D]">트이는</span> 순간.
          </h1>
          <p className="mt-6 max-w-md leading-relaxed text-[#5A6072]">
            소수정예 4인, 레벨별 맞춤 수업. 문법 암기가 아니라 오늘 배운 걸 바로
            말하는 회화 학원, 링고.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#test"
              className="rounded-full bg-[#EE6A4D] px-8 py-3.5 text-center text-sm font-medium text-white transition-colors hover:bg-[#f27e63]"
            >
              무료 레벨 테스트
            </a>
            <a
              href="#curriculum"
              className="rounded-full px-8 py-3.5 text-center text-sm font-medium text-[#22283B] ring-1 ring-[#DDD5C7] transition-colors hover:ring-[#EE6A4D]"
            >
              커리큘럼 보기
            </a>
          </div>
        </MotionReveal>

        <MotionReveal delay={0.1}>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-[#EFE8DB]">
            <Image
              src="/demo/lingo/hero-v2.jpg"
              alt="링고 영어 수업"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </MotionReveal>
      </section>

      {/* ── Stats ── */}
      <section className="border-y border-[#ECE6DA] bg-[#F6EFE4]">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-6 px-6 py-10 md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-[family-name:var(--font-lingo-display)] text-3xl font-bold text-[#EE6A4D] md:text-4xl">
                {s.n}
              </p>
              <p className="mt-1 text-sm text-[#6B7086]">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Why ── */}
      <section id="why" className="scroll-mt-16 py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-12 text-center">
            <p className="mb-2 text-sm font-semibold tracking-wide text-[#EE6A4D]">WHY LINGO</p>
            <h2 className="text-3xl font-extrabold text-[#22283B] md:text-4xl">
              왜 링고에서 트일까요
            </h2>
          </MotionReveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((v) => {
              const Icon = ICONS[v.icon] ?? Users;
              return (
                <MotionReveal key={v.title}>
                  <div className="h-full rounded-2xl bg-white p-7 ring-1 ring-[#ECE6DA]">
                    <div className="grid size-11 place-items-center rounded-xl bg-[#FCE9E2] text-[#EE6A4D]">
                      <Icon className="size-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-[#22283B]">{v.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5A6072]">{v.desc}</p>
                  </div>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Curriculum ── */}
      <section id="curriculum" className="scroll-mt-16 border-y border-[#ECE6DA] bg-[#F6EFE4] py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-12 text-center">
            <p className="mb-2 text-sm font-semibold tracking-wide text-[#EE6A4D]">CURRICULUM</p>
            <h2 className="text-3xl font-extrabold text-[#22283B] md:text-4xl">레벨별 커리큘럼</h2>
            <p className="mt-3 text-[#6B7086]">지금 내 레벨부터, 목표까지 단계별로.</p>
          </MotionReveal>
          <Curriculum />
        </div>
      </section>

      {/* ── Level Test ── */}
      <section id="test" className="scroll-mt-16 py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-12 text-center">
            <p className="mb-2 text-sm font-semibold tracking-wide text-[#EE6A4D]">LEVEL TEST</p>
            <h2 className="text-3xl font-extrabold text-[#22283B] md:text-4xl">1분 무료 레벨 테스트</h2>
            <p className="mt-3 text-[#6B7086]">5개 질문으로 나에게 맞는 시작 레벨을 확인하세요.</p>
          </MotionReveal>
          <LevelTest />
        </div>
      </section>

      {/* ── Teachers ── */}
      <section id="teachers" className="scroll-mt-16 border-y border-[#ECE6DA] bg-[#F6EFE4] py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-12 text-center">
            <p className="mb-2 text-sm font-semibold tracking-wide text-[#EE6A4D]">TEACHERS</p>
            <h2 className="text-3xl font-extrabold text-[#22283B] md:text-4xl">함께할 선생님</h2>
            <p className="mt-3 text-[#6B7086]">원어민 회화 + 한국인 코치의 밀착 관리.</p>
          </MotionReveal>
          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
            {TEACHERS.map((t) => (
              <MotionReveal key={t.id}>
                <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-[#ECE6DA]">
                  <div className="relative aspect-[4/5] w-full bg-[#EFE8DB]">
                    <Image src={t.photo} alt={t.name} fill sizes="(max-width:768px) 50vw, 25vw" className="object-cover" />
                  </div>
                  <div className="p-4">
                    <p className="text-xs font-medium text-[#EE6A4D]">{t.role}</p>
                    <p className="mt-1 font-[family-name:var(--font-lingo-display)] text-lg font-bold text-[#22283B]">{t.name}</p>
                    <p className="mt-1 text-xs text-[#8A8FA0]">{t.specialty}</p>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Reviews ── */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-12 text-center">
            <p className="mb-2 text-sm font-semibold tracking-wide text-[#EE6A4D]">REVIEWS</p>
            <h2 className="text-3xl font-extrabold text-[#22283B] md:text-4xl">수강생 후기</h2>
          </MotionReveal>
          <div className="grid gap-6 md:grid-cols-3">
            {REVIEWS.map((r) => (
              <MotionReveal key={r.name}>
                <figure className="flex h-full flex-col rounded-2xl bg-white p-7 ring-1 ring-[#ECE6DA]">
                  <div className="flex gap-0.5 text-[#EE6A4D]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="size-4 fill-[#EE6A4D] text-[#EE6A4D]" />
                    ))}
                  </div>
                  <blockquote className="mt-4 flex-1 leading-relaxed text-[#3A3F52]">“{r.body}”</blockquote>
                  <figcaption className="mt-5 text-sm text-[#8A8FA0]">
                    <span className="font-medium text-[#22283B]">{r.name}</span> · {r.course}
                  </figcaption>
                </figure>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Apply ── */}
      <section id="apply" className="scroll-mt-16 border-y border-[#ECE6DA] bg-[#F6EFE4] py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-12 text-center">
            <p className="mb-2 text-sm font-semibold tracking-wide text-[#EE6A4D]">FREE TRIAL</p>
            <h2 className="text-3xl font-extrabold text-[#22283B] md:text-4xl">무료 상담 신청</h2>
            <p className="mt-3 text-[#6B7086]">부담 없이 레벨 상담부터. 강요 없이 딱 맞는 반만 안내해요.</p>
          </MotionReveal>
          <LingoApply />
        </div>
      </section>

      {/* ── Location ── */}
      <section id="location" className="scroll-mt-16 py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-6 md:grid-cols-2">
          <MotionReveal>
            <p className="mb-2 text-sm font-semibold tracking-wide text-[#EE6A4D]">LOCATION</p>
            <h2 className="text-3xl font-extrabold text-[#22283B] md:text-4xl">오시는 길</h2>
            <dl className="mt-8 space-y-5">
              <Row icon={<MapPin className="size-4 text-[#EE6A4D]" />} k="주소">
                서울 강남구 강남대로 000, 5층 (강남역 4번 출구 3분)
              </Row>
              <Row icon={<Clock className="size-4 text-[#EE6A4D]" />} k="운영시간">
                평일 10:00–22:00 · 토 10:00–17:00 · 일 휴무
              </Row>
              <Row icon={<Phone className="size-4 text-[#EE6A4D]" />} k="전화">
                <a href="tel:020000000" className="text-[#22283B]">02-000-0000</a>
              </Row>
            </dl>
          </MotionReveal>
          <MotionReveal delay={0.1}>
            <LingoMap className="aspect-[4/3] w-full overflow-hidden rounded-3xl ring-1 ring-[#ECE6DA]" />
          </MotionReveal>
        </div>
      </section>
    </main>
  );
}

function Row({ icon, k, children }: { icon: React.ReactNode; k: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-[#ECE6DA] pt-4">
      <dt className="flex items-center gap-1.5 text-sm text-[#8A8FA0]">
        {icon}
        {k}
      </dt>
      <dd className="mt-1.5 leading-relaxed text-[#22283B]">{children}</dd>
    </div>
  );
}
