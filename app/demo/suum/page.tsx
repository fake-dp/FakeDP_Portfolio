import Image from "next/image";
import { MotionReveal } from "@/components/common/motion-reveal";
import { BreathingGuide } from "./_components/breathing-guide";
import { ClassSchedule } from "./_components/class-schedule";
import { SuumMap } from "./_components/suum-map";

const BENEFITS = [
  { no: "01", title: "긴장한 몸을 풀어요", desc: "굳은 어깨와 허리, 바른 정렬과 스트레칭으로 하루의 무게를 내려놓습니다." },
  { no: "02", title: "마음이 차분해져요", desc: "호흡에 집중하는 동안 생각이 가라앉고, 불안과 스트레스가 옅어집니다." },
  { no: "03", title: "잠이 깊어져요", desc: "이완과 규칙적인 수련이 수면의 질을 높여 아침이 가벼워집니다." },
  { no: "04", title: "나에게 돌아와요", desc: "잠시 멈추는 시간이 쌓여, 바쁜 일상 속에서도 중심을 잃지 않게 합니다." },
];

const CLASSES = [
  { name: "하타 요가", desc: "기본 자세와 호흡으로 몸의 균형을 찾습니다.", level: "입문" },
  { name: "빈야사 플로우", desc: "호흡에 맞춰 이어지는 흐름, 부드러운 움직임.", level: "중급" },
  { name: "인 요가", desc: "오래 머무는 자세로 깊이 이완합니다.", level: "전체" },
  { name: "필라테스", desc: "코어를 깨우고 자세를 바로잡습니다.", level: "전체" },
];

const PLANS = [
  { name: "체험 클래스", price: "20,000", unit: "1회", note: "처음이라면 가볍게", featured: false },
  { name: "정기권", price: "180,000", unit: "월 8회", note: "가장 많이 찾는", featured: true },
  { name: "무제한", price: "260,000", unit: "월 무제한", note: "매일 오고 싶다면", featured: false },
];

const TEACHERS = [
  { name: "김수아", role: "하타 · 빈야사", photo: "/demo/suum/suum-1.jpg" },
  { name: "이서연", role: "플로우 · 명상", photo: "/demo/suum/suum-2.jpg" },
  { name: "박지호", role: "인 요가 · 밸런스", photo: "/demo/suum/suum-3.jpg" },
  { name: "정하늘", role: "필라테스 · 코어", photo: "/demo/suum/suum-4.jpg" },
];

export default function SuumPage() {
  return (
    <main>
      {/* ── Hero ── */}
      <section className="relative isolate flex min-h-screen items-center overflow-hidden">
        {/* 배경: 요가 장면 */}
        <Image
          src="/demo/suum/hero.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover object-center"
        />
        {/* 좌측 텍스트 가독성용 밝은 스크림(좌 30%까지 불투명 → 오른쪽 이미지 노출) */}
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#F2EFE9_0%,#F2EFE9_30%,rgba(242,239,233,0.35)_62%,rgba(242,239,233,0)_100%)]" />
        <div className="absolute inset-x-0 top-0 -z-10 h-24 bg-gradient-to-b from-[#F2EFE9]/50 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-5xl px-6 pt-24">
          <MotionReveal>
            <p className="mb-6 text-sm tracking-[0.4em] text-[#78826A]">YOGA &amp; PILATES STUDIO</p>
            <h1 className="font-[family-name:var(--font-suum-serif)] text-5xl leading-[1.25] tracking-tight text-[#33302A] md:text-7xl md:leading-[1.2]">
              천천히, 깊게.
              <br />
              숨을 고르는 시간.
            </h1>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-[#6B675E]">
              바쁜 하루 사이, 잠시 멈춰 호흡하는 작은 스튜디오. 처음이어도 괜찮아요. 당신의 속도에
              맞춰 시작합니다.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href="#membership"
                className="rounded-full bg-[#78826A] px-8 py-3.5 text-center text-[#F2EFE9] transition-colors hover:bg-[#67715A]"
              >
                첫 수업 예약
              </a>
              <a
                href="#classes"
                className="rounded-full border border-[#C4BFB2] px-8 py-3.5 text-center text-[#6B675E] transition-colors hover:border-[#78826A] hover:text-[#78826A]"
              >
                클래스 둘러보기
              </a>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* ── Philosophy ── */}
      <section className="mx-auto max-w-3xl px-6 py-24 text-center md:py-32">
        <MotionReveal>
          <p className="mb-6 text-sm tracking-[0.3em] text-[#78826A]">OUR PHILOSOPHY</p>
          <p className="font-[family-name:var(--font-suum-serif)] text-2xl leading-[1.7] text-[#33302A] md:text-3xl md:leading-[1.7]">
            잘하는 것보다 중요한 건 꾸준히 나에게 돌아오는 일. 우리는 완벽한 자세가 아니라 편안한
            호흡을 먼저 배웁니다.
          </p>
        </MotionReveal>
      </section>

      {/* ── Benefits ── */}
      <section className="mx-auto max-w-5xl px-6 pb-24 pt-24 md:pb-32 md:pt-40">
        <MotionReveal className="mb-14">
          <p className="mb-4 text-sm tracking-[0.3em] text-[#78826A]">WHY YOGA</p>
          <h2 className="font-[family-name:var(--font-suum-serif)] text-4xl text-[#33302A] md:text-5xl">
            요가가 건네는 것
          </h2>
        </MotionReveal>
        <div className="grid gap-x-12 gap-y-12 sm:grid-cols-2">
          {BENEFITS.map((b, i) => (
            <MotionReveal key={b.no} delay={(i % 2) * 0.08}>
              <div className="flex gap-6">
                <span className="font-[family-name:var(--font-suum-serif)] text-2xl text-[#B6BCA6]">
                  {b.no}
                </span>
                <div>
                  <h3 className="font-[family-name:var(--font-suum-serif)] text-xl text-[#33302A]">
                    {b.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-[#6B675E]">{b.desc}</p>
                </div>
              </div>
            </MotionReveal>
          ))}
        </div>
      </section>

      {/* ── Breathing (interactive) ── */}
      <section className="border-y border-[#DCD7CB] bg-[#EAE6DD] py-24 md:py-32">
        <div className="mx-auto max-w-5xl px-6">
          <MotionReveal className="mb-14 text-center">
            <p className="mb-4 text-sm tracking-[0.3em] text-[#78826A]">BREATHE</p>
            <h2 className="font-[family-name:var(--font-suum-serif)] text-3xl text-[#33302A] md:text-4xl">
              지금, 한 번 함께 호흡해요
            </h2>
            <p className="mt-4 text-[#6B675E]">원을 따라 천천히 들이쉬고, 내쉬어 보세요.</p>
          </MotionReveal>
          <MotionReveal>
            <BreathingGuide />
          </MotionReveal>
        </div>
      </section>

      {/* ── Classes ── */}
      <section id="classes" className="scroll-mt-24 py-24 md:py-32">
        <div className="mx-auto max-w-5xl px-6">
          <MotionReveal className="mb-14">
            <p className="mb-4 text-sm tracking-[0.3em] text-[#78826A]">CLASSES</p>
            <h2 className="font-[family-name:var(--font-suum-serif)] text-4xl text-[#33302A] md:text-5xl">
              클래스
            </h2>
          </MotionReveal>
          <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {CLASSES.map((c, i) => (
              <MotionReveal key={c.name} delay={(i % 2) * 0.08}>
                <div className="border-t border-[#DCD7CB] pt-6">
                  <div className="flex items-baseline justify-between">
                    <h3 className="font-[family-name:var(--font-suum-serif)] text-2xl text-[#33302A]">
                      {c.name}
                    </h3>
                    <span className="text-sm tracking-wide text-[#78826A]">{c.level}</span>
                  </div>
                  <p className="mt-3 leading-relaxed text-[#6B675E]">{c.desc}</p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Schedule (interactive) ── */}
      <section id="schedule" className="scroll-mt-24 border-y border-[#DCD7CB] bg-[#EAE6DD] py-24 md:py-32">
        <div className="mx-auto max-w-5xl px-6">
          <MotionReveal className="mb-14 text-center">
            <p className="mb-4 text-sm tracking-[0.3em] text-[#78826A]">SCHEDULE</p>
            <h2 className="font-[family-name:var(--font-suum-serif)] text-4xl text-[#33302A] md:text-5xl">
              주간 시간표
            </h2>
            <p className="mt-4 text-[#6B675E]">요일을 골라 클래스를 확인하고 예약하세요.</p>
          </MotionReveal>
          <MotionReveal>
            <ClassSchedule />
          </MotionReveal>
        </div>
      </section>

      {/* ── Membership ── */}
      <section id="membership" className="scroll-mt-24 py-24 md:py-32">
        <div className="mx-auto max-w-5xl px-6">
          <MotionReveal className="mb-14 text-center">
            <p className="mb-4 text-sm tracking-[0.3em] text-[#78826A]">MEMBERSHIP</p>
            <h2 className="font-[family-name:var(--font-suum-serif)] text-4xl text-[#33302A] md:text-5xl">
              멤버십
            </h2>
          </MotionReveal>
          <div className="grid gap-6 md:grid-cols-3">
            {PLANS.map((p, i) => (
              <MotionReveal key={p.name} delay={i * 0.08}>
                <div
                  className={
                    "flex h-full flex-col items-center gap-3 rounded-2xl border p-8 text-center " +
                    (p.featured
                      ? "border-[#78826A] bg-[#78826A] text-[#F2EFE9]"
                      : "border-[#DCD7CB] bg-[#F7F5F0] text-[#33302A]")
                  }
                >
                  <span
                    className={
                      "text-xs tracking-[0.2em] " + (p.featured ? "text-[#F2EFE9]/70" : "text-[#78826A]")
                    }
                  >
                    {p.note}
                  </span>
                  <h3 className="font-[family-name:var(--font-suum-serif)] text-2xl">{p.name}</h3>
                  <p className="mt-2">
                    <span className="font-[family-name:var(--font-suum-serif)] text-3xl">{p.price}</span>
                    <span className={p.featured ? "text-[#F2EFE9]/70" : "text-[#8A857A]"}>원</span>
                  </p>
                  <span className={"text-sm " + (p.featured ? "text-[#F2EFE9]/70" : "text-[#8A857A]")}>
                    {p.unit}
                  </span>
                  <a
                    href="#"
                    className={
                      "mt-5 w-full rounded-full py-2.5 text-sm transition-colors " +
                      (p.featured
                        ? "bg-[#F2EFE9] text-[#33302A] hover:bg-white"
                        : "border border-[#C4BFB2] text-[#6B675E] hover:border-[#78826A] hover:text-[#78826A]")
                    }
                  >
                    선택하기
                  </a>
                </div>
              </MotionReveal>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-[#A8A296]">* 데모 화면 — 실제 결제되지 않습니다.</p>
        </div>
      </section>

      {/* ── Teachers ── */}
      <section className="border-t border-[#DCD7CB] bg-[#EAE6DD] py-24 md:py-32">
        <div className="mx-auto max-w-5xl px-6">
          <MotionReveal className="mb-14">
            <p className="mb-4 text-sm tracking-[0.3em] text-[#78826A]">TEACHERS</p>
            <h2 className="font-[family-name:var(--font-suum-serif)] text-4xl text-[#33302A] md:text-5xl">
              선생님
            </h2>
          </MotionReveal>
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {TEACHERS.map((t) => (
              <MotionReveal key={t.name}>
                <div className="flex flex-col gap-3">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-[#DDE0D3]">
                    <Image
                      src={t.photo}
                      alt={`${t.name} 선생님`}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="font-[family-name:var(--font-suum-serif)] text-lg text-[#33302A]">
                      {t.name}
                    </p>
                    <p className="text-sm text-[#8A857A]">{t.role}</p>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Visit ── */}
      <section id="visit" className="scroll-mt-24 py-24 md:py-32">
        <div className="mx-auto grid max-w-5xl gap-12 px-6 md:grid-cols-2">
          <MotionReveal>
            <p className="mb-4 text-sm tracking-[0.3em] text-[#78826A]">VISIT</p>
            <h2 className="font-[family-name:var(--font-suum-serif)] text-4xl leading-tight text-[#33302A] md:text-5xl">
              오시는 길
            </h2>
            <dl className="mt-8 flex flex-col gap-6">
              {[
                { k: "주소", v: "서울 종로구 어딘가 12, 3층" },
                { k: "운영시간", v: "평일 07:00–22:00 · 주말 09:00–18:00" },
                { k: "문의", v: "02-345-6789" },
              ].map((r) => (
                <div key={r.k} className="border-t border-[#DCD7CB] pt-4">
                  <dt className="text-sm tracking-wide text-[#A8A296]">{r.k}</dt>
                  <dd className="mt-1 text-lg text-[#33302A]">{r.v}</dd>
                </div>
              ))}
            </dl>
          </MotionReveal>
          <MotionReveal delay={0.1}>
            <SuumMap className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#DCD7CB]" />
          </MotionReveal>
        </div>
      </section>
    </main>
  );
}
