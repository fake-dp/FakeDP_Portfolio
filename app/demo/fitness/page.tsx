import Image from "next/image";
import { MotionReveal } from "@/components/common/motion-reveal";
import { Timetable } from "./_components/timetable";
import { Pricing } from "./_components/pricing";
import { Marquee } from "./_components/marquee";
import { Stats } from "./_components/stats";
import { PulseLine } from "./_components/pulse-line";

const PROGRAMS = [
  { no: "01", name: "크로스핏", desc: "고강도 서킷으로 전신을 태운다." },
  { no: "02", name: "파워리프팅", desc: "스쿼트·벤치·데드, 3대 운동의 정석." },
  { no: "03", name: "펑셔널", desc: "일상의 움직임을 더 강하게." },
  { no: "04", name: "복싱 컨디셔닝", desc: "타격과 심폐를 동시에." },
  { no: "05", name: "퍼스널 트레이닝", desc: "1:1 맞춤 코칭으로 확실하게." },
  { no: "06", name: "모빌리티·리커버리", desc: "회복과 가동성으로 오래간다." },
];

const TRAINERS = [
  { name: "김도현", role: "Head Coach · 컨디셔닝", photo: "/demo/fitness/coach-1.jpg" },
  { name: "박세훈", role: "스트렝스 · 파워리프팅", photo: "/demo/fitness/coach-2.jpg" },
  { name: "이재민", role: "크로스핏 · 복싱", photo: "/demo/fitness/coach-3.jpg" },
  { name: "정유나", role: "모빌리티 · 리커버리", photo: "/demo/fitness/coach-4.jpg" },
  { name: "최지훈", role: "다이어트 · 체지방 감량", photo: "/demo/fitness/coach-5.jpg" },
  { name: "한소희", role: "필라테스 · 코어", photo: "/demo/fitness/coach-6.jpg" },
  { name: "오태양", role: "보디빌딩 · 벌크업", photo: "/demo/fitness/coach-7.jpg" },
  { name: "서예린", role: "재활 · 스트레칭", photo: "/demo/fitness/coach-8.jpg" },
];

export default function FitnessPage() {
  return (
    <main>
      {/* ── Hero (video-ready) ── */}
      <section className="relative flex h-screen min-h-[640px] w-full items-center overflow-hidden">
        {/* 배경 영상: hero.mp4 넣으면 자동 재생. 없으면 아래 라임 라디얼 배경. */}
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/demo/fitness/hero.jpg"
          className="absolute inset-0 z-0 h-full w-full object-cover opacity-60"
        >
          <source src="/demo/fitness/hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_25%_35%,rgba(199,247,62,0.12),transparent_60%),#0B0B0D]" />
        <div className="absolute inset-0 z-[1] bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/30 to-[#0B0B0D]/60" />

        {/* 거대 워터마크 */}
        <span className="pointer-events-none absolute -right-6 bottom-0 z-[2] select-none font-[family-name:var(--font-fitness)] text-[26vw] leading-none text-white/[0.04]">
          FORGE
        </span>

        <div className="relative z-10 mx-auto w-full max-w-6xl px-6">
          <div className="mb-5 flex items-center gap-4">
            <p className="font-[family-name:var(--font-fitness)] text-sm tracking-[0.3em] text-[#C7F73E]">
              STRENGTH · CONDITIONING
            </p>
            <PulseLine className="h-4 w-24" />
          </div>
          <h1 className="text-6xl font-black leading-[0.9] tracking-tight text-white md:text-[7.5rem]">
            한계는 매일
            <br />
            다시 쓰인다.
          </h1>
          <p className="mt-6 max-w-md text-lg text-white/70">
            크로스핏부터 PT까지. 당신의 다음 기록을 만드는 곳, FORGE.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#membership"
              className="rounded-full bg-[#C7F73E] px-8 py-4 text-center font-bold text-[#0B0B0D] transition-transform hover:scale-105"
            >
              무료 체험 예약
            </a>
            <a
              href="#classes"
              className="rounded-full border border-white/25 px-8 py-4 text-center font-bold text-white transition-colors hover:border-[#C7F73E] hover:text-[#C7F73E]"
            >
              클래스 보기
            </a>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-[11px] uppercase tracking-[0.3em] text-white/40">
          Scroll
        </div>
      </section>

      {/* ── Marquee ── */}
      <Marquee
        items={[
          "NO EXCUSES",
          "PUSH YOUR LIMIT",
          "EVERY REP COUNTS",
          "STRONGER EVERYDAY",
          "FORGE YOURSELF",
        ]}
      />

      {/* ── Stats + intro ── */}
      <section className="border-b border-white/10 py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2">
          <MotionReveal>
            <h2 className="text-4xl font-black leading-tight text-white md:text-5xl">
              숫자로 증명하는
              <br />
              <span className="text-[#C7F73E]">FORGE의 힘.</span>
            </h2>
            <p className="mt-5 max-w-md text-white/60">
              매일 채워지는 클래스, 함께 성장하는 회원들. 결과로 말합니다.
            </p>
          </MotionReveal>
          <MotionReveal delay={0.1}>
            <Stats />
          </MotionReveal>
        </div>
      </section>

      {/* ── Brand ── */}
      <section id="brand" className="scroll-mt-20 border-b border-white/10 py-24 md:py-32">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 md:grid-cols-2">
          <MotionReveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
              <Image
                src="/demo/fitness/hero.jpg"
                alt="FORGE 짐 내부"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/70 via-transparent to-transparent" />
              <span className="pointer-events-none absolute bottom-4 left-5 font-[family-name:var(--font-fitness)] text-6xl leading-none text-white/10">
                SINCE 2019
              </span>
            </div>
          </MotionReveal>
          <MotionReveal delay={0.1}>
            <p className="mb-3 font-[family-name:var(--font-fitness)] tracking-[0.2em] text-[#C7F73E]">
              OUR BRAND
            </p>
            <h2 className="text-4xl font-black leading-tight text-white md:text-5xl">
              단련은 몸이 아니라
              <br />
              <span className="text-[#C7F73E]">태도</span>를 바꾼다.
            </h2>
            <p className="mt-6 text-white/60">
              FORGE는 &lsquo;대장간&rsquo;이라는 이름 그대로, 스스로를 두드려 더 단단하게
              만드는 공간입니다. 화려한 기구보다 정확한 자세, 유행보다 꾸준함. 우리는
              결과가 아니라 &lsquo;매일의 한 번&rsquo;을 설계합니다.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { k: "코칭 철학", v: "자세 우선" },
                { k: "운영 원칙", v: "소수 정예" },
                { k: "목표", v: "지속 가능" },
              ].map((b) => (
                <div key={b.k} className="rounded-xl border border-white/10 bg-[#141417] p-4">
                  <p className="text-xs text-white/40">{b.k}</p>
                  <p className="mt-1 font-bold text-white">{b.v}</p>
                </div>
              ))}
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* ── Programs ── */}
      <section id="programs" className="scroll-mt-20 py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-12">
            <p className="mb-3 font-[family-name:var(--font-fitness)] tracking-[0.2em] text-[#C7F73E]">
              PROGRAMS
            </p>
            <h2 className="text-4xl font-black text-white md:text-5xl">프로그램</h2>
          </MotionReveal>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PROGRAMS.map((p, i) => (
              <MotionReveal key={p.name} delay={(i % 3) * 0.06}>
                <div className="group flex h-full flex-col gap-3 rounded-2xl border border-white/10 bg-[#141417] p-8 transition-colors hover:border-[#C7F73E]/60">
                  <span className="font-[family-name:var(--font-fitness)] text-3xl text-white/20 transition-colors group-hover:text-[#C7F73E]">
                    {p.no}
                  </span>
                  <h3 className="text-2xl font-black text-white">{p.name}</h3>
                  <p className="text-sm text-white/50">{p.desc}</p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Classes (interactive) ── */}
      <section id="classes" className="scroll-mt-20 border-t border-white/10 bg-[#0E0E11] py-24 md:py-32">
        <div className="mx-auto max-w-4xl px-6">
          <MotionReveal className="mb-12">
            <p className="mb-3 font-[family-name:var(--font-fitness)] tracking-[0.2em] text-[#C7F73E]">
              CLASSES
            </p>
            <h2 className="text-4xl font-black text-white md:text-5xl">주간 클래스 시간표</h2>
            <p className="mt-4 text-white/60">요일을 고르고 원하는 클래스를 예약하세요.</p>
          </MotionReveal>
          <MotionReveal>
            <Timetable />
          </MotionReveal>
        </div>
      </section>

      {/* ── Membership (interactive) ── */}
      <section id="membership" className="scroll-mt-20 py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-12 text-center">
            <p className="mb-3 font-[family-name:var(--font-fitness)] tracking-[0.2em] text-[#C7F73E]">
              MEMBERSHIP
            </p>
            <h2 className="text-4xl font-black text-white md:text-5xl">멤버십</h2>
            <p className="mt-4 text-white/60">목표에 맞는 플랜을 선택하세요.</p>
          </MotionReveal>
          <MotionReveal>
            <Pricing />
          </MotionReveal>
        </div>
      </section>

      {/* ── Event ── */}
      <section id="event" className="scroll-mt-20 border-t border-white/10 bg-[#0E0E11] py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-3 font-[family-name:var(--font-fitness)] tracking-[0.2em] text-[#C7F73E]">
                EVENT
              </p>
              <h2 className="text-4xl font-black text-white md:text-5xl">진행 중인 이벤트</h2>
            </div>
            <p className="text-sm text-white/40">2026.07 기준 · 조기 마감될 수 있습니다</p>
          </MotionReveal>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                tag: "신규 오픈",
                title: "첫 달 50% 할인",
                desc: "3호점 오픈 기념. 신규 등록 회원 대상 첫 달 반값.",
                until: "~07.31",
              },
              {
                tag: "친구 추천",
                title: "1+1 PT 세션",
                desc: "친구와 함께 등록 시 PT 4회를 8회로. 둘 다 혜택.",
                until: "상시",
              },
              {
                tag: "얼리버드",
                title: "새벽반 30% 할인",
                desc: "오전 6–8시 클래스 한정. 하루를 먼저 여는 사람들에게.",
                until: "~08.15",
              },
            ].map((e, i) => (
              <MotionReveal key={e.title} delay={i * 0.08}>
                <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#141417] p-7 transition-colors hover:border-[#C7F73E]/60">
                  <span className="mb-5 inline-flex w-fit rounded-full bg-[#C7F73E]/15 px-3 py-1 text-xs font-bold text-[#C7F73E]">
                    {e.tag}
                  </span>
                  <h3 className="text-2xl font-black text-white">{e.title}</h3>
                  <p className="mt-2 flex-1 text-sm text-white/50">{e.desc}</p>
                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="text-xs text-white/40">{e.until}</span>
                    <span className="text-sm font-bold text-white transition-colors group-hover:text-[#C7F73E]">
                      자세히 →
                    </span>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Trainers ── */}
      <section id="trainers" className="scroll-mt-20 border-t border-white/10 py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-12">
            <p className="mb-3 font-[family-name:var(--font-fitness)] tracking-[0.2em] text-[#C7F73E]">
              TRAINERS
            </p>
            <h2 className="text-4xl font-black text-white md:text-5xl">코치진</h2>
          </MotionReveal>
          <MotionReveal>
            <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
              {TRAINERS.map((t) => (
                <div key={t.name} className="group flex flex-col gap-3">
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-[#141417]">
                    <Image
                      src={t.photo}
                      alt={`${t.name} 코치`}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/60 via-transparent to-transparent" />
                  </div>
                  <div>
                    <p className="font-bold text-white">{t.name}</p>
                    <p className="text-sm text-white/50">{t.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* ── Magazine ── */}
      <section id="magazine" className="scroll-mt-20 border-t border-white/10 bg-[#0E0E11] py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-12">
            <p className="mb-3 font-[family-name:var(--font-fitness)] tracking-[0.2em] text-[#C7F73E]">
              MAGAZINE
            </p>
            <h2 className="text-4xl font-black text-white md:text-5xl">FORGE 매거진</h2>
            <p className="mt-4 text-white/60">코치가 직접 쓰는 훈련·영양·회복 이야기.</p>
          </MotionReveal>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                cat: "TRAINING",
                title: "3대 운동, 무게보다 중요한 3가지",
                read: "6분",
                img: "/demo/fitness/mag-1.jpg",
              },
              {
                cat: "NUTRITION",
                title: "근성장을 위한 하루 단백질 계산법",
                read: "4분",
                img: "/demo/fitness/mag-2.jpg",
              },
              {
                cat: "RECOVERY",
                title: "운동만큼 중요한 회복 루틴 설계",
                read: "5분",
                img: "/demo/fitness/mag-3.jpg",
              },
            ].map((a, i) => (
              <MotionReveal key={a.title} delay={i * 0.08}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#141417] transition-colors hover:border-white/25">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={a.img}
                      alt={a.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#141417] via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-4 rounded-full bg-black/50 px-3 py-1 text-xs font-bold tracking-wide text-[#C7F73E] backdrop-blur-sm">
                      {a.cat}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="flex-1 text-lg font-bold leading-snug text-white">
                      {a.title}
                    </h3>
                    <span className="mt-4 text-xs text-white/40">읽는 데 {a.read}</span>
                  </div>
                </article>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Center ── */}
      <section id="center" className="scroll-mt-20 border-t border-white/10 py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-12">
            <p className="mb-3 font-[family-name:var(--font-fitness)] tracking-[0.2em] text-[#C7F73E]">
              CENTER
            </p>
            <h2 className="text-4xl font-black text-white md:text-5xl">센터 안내</h2>
          </MotionReveal>
          <div className="grid gap-6 md:grid-cols-5">
            <MotionReveal className="md:col-span-3">
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl">
                <Image
                  src="/demo/fitness/hero.jpg"
                  alt="FORGE 센터 전경"
                  fill
                  sizes="(max-width: 768px) 100vw, 60vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/80 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-6">
                  <p className="font-[family-name:var(--font-fitness)] text-2xl text-white">
                    FORGE 강남 본점
                  </p>
                  <p className="text-sm text-white/60">지하 1층 · 380평 규모</p>
                </div>
              </div>
            </MotionReveal>
            <MotionReveal delay={0.1} className="md:col-span-2">
              <div className="flex h-full flex-col justify-center gap-6 rounded-3xl border border-white/10 bg-[#141417] p-8">
                {[
                  { k: "주소", v: "서울 강남구 테헤란로 123, B1" },
                  { k: "운영시간", v: "평일 06:00–24:00 · 주말 08:00–20:00" },
                  { k: "시설", v: "샤워실 · 라커 · 주차 2시간 무료" },
                  { k: "문의", v: "02-1234-5678" },
                ].map((r) => (
                  <div key={r.k} className="flex flex-col gap-1 border-b border-white/10 pb-4 last:border-0 last:pb-0">
                    <span className="text-xs font-bold tracking-wide text-[#C7F73E]">{r.k}</span>
                    <span className="text-white">{r.v}</span>
                  </div>
                ))}
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative overflow-hidden bg-[#C7F73E]">
        <span className="pointer-events-none absolute -left-6 bottom-0 select-none font-[family-name:var(--font-fitness)] text-[22vw] leading-none text-[#0B0B0D]/5">
          START
        </span>
        <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-24 text-center md:py-32">
          <h2 className="text-5xl font-black leading-tight text-[#0B0B0D] md:text-7xl">
            오늘, 시작하라.
          </h2>
          <p className="max-w-md text-[#0B0B0D]/70">
            첫 방문 무료 체험. 지금 예약하고 다음 기록을 만드세요.
          </p>
          <a
            href="#membership"
            className="rounded-full bg-[#0B0B0D] px-8 py-4 font-bold text-white transition-transform hover:scale-105"
          >
            무료 체험 예약하기
          </a>
        </div>
      </section>
    </main>
  );
}
