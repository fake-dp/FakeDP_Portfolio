import { MotionReveal } from "@/components/common/motion-reveal";
import { BoltMarquee } from "./_components/bolt-marquee";
import { DrinkBuilder } from "./_components/drink-builder";
import { PunchCard } from "./_components/punch-card";

const MENU = [
  { emoji: "☕", name: "볼트 라떼", desc: "진한 샷 + 벨벳 우유", price: "5,000", bg: "#2B4DFF", fg: "#FFFCF2" },
  { emoji: "🧋", name: "흑당 밀크티", desc: "쫀득 펄 듬뿍", price: "5,500", bg: "#FFE01B", fg: "#111" },
  { emoji: "🍓", name: "딸기 크림", desc: "생딸기 + 크림 폭탄", price: "6,000", bg: "#FF5FA2", fg: "#111" },
  { emoji: "🍰", name: "빈 케이크", desc: "묵직한 초코 파운드", price: "5,500", bg: "#111", fg: "#FFFCF2" },
  { emoji: "🥐", name: "소금 크루아상", desc: "겉바속촉 버터결", price: "4,500", bg: "#4CAF50", fg: "#FFFCF2" },
  { emoji: "🍪", name: "빅 청키 쿠키", desc: "손바닥만 한 사이즈", price: "4,000", bg: "#FF7A2F", fg: "#111" },
];

export default function BoltPage() {
  return (
    <main>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden border-b-[3px] border-[#111]">
        {/* 배경 색블록 (데스크톱만) */}
        <div className="absolute right-0 top-0 z-0 hidden h-full w-[38%] bg-[#2B4DFF] md:block" />
        <div className="absolute right-16 top-14 z-0 hidden size-40 rounded-full border-[3px] border-[#111] bg-[#FFE01B] md:block" />
        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-[1.2fr_1fr] md:py-24">
          <div>
            <span className="inline-block -rotate-2 border-[3px] border-[#111] bg-[#FF5FA2] px-3 py-1 text-sm font-bold text-[#111] shadow-[3px_3px_0_0_#111]">
              OPEN LATE · 밤 11시까지
            </span>
            <h1 className="mt-6 font-[family-name:var(--font-bolt-display)] text-6xl leading-[0.95] tracking-tight text-[#111] md:text-8xl">
              커피 한 방,
              <br />
              디저트 한 입.
            </h1>
            <p className="mt-6 max-w-md text-lg font-medium text-[#111]/70">
              시끄럽고 달콤한 동네 디저트 카페. 취향대로 만들고, 도장 모으고, 늦게까지 놀다 가요.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#build"
                className="border-[3px] border-[#111] bg-[#2B4DFF] px-7 py-3.5 text-center font-bold text-[#FFFCF2] shadow-[4px_4px_0_0_#111] transition-transform hover:translate-x-1 hover:translate-y-1 hover:shadow-[1px_1px_0_0_#111]"
              >
                내 음료 만들기
              </a>
              <a
                href="#menu"
                className="border-[3px] border-[#111] bg-[#FFFCF2] px-7 py-3.5 text-center font-bold text-[#111] shadow-[4px_4px_0_0_#111] transition-transform hover:translate-x-1 hover:translate-y-1 hover:shadow-[1px_1px_0_0_#111]"
              >
                메뉴 보기
              </a>
            </div>
          </div>
          {/* 큰 이모지 스택 */}
          <div className="relative hidden md:block">
            <div className="ml-auto flex w-fit rotate-3 flex-col gap-4 border-[3px] border-[#111] bg-[#FFFCF2] p-6 shadow-[8px_8px_0_0_#111]">
              <span className="text-[7rem] leading-none">🧋</span>
              <span className="border-t-2 border-[#111] pt-3 text-center font-[family-name:var(--font-bolt-display)] text-[#111]">
                오늘의 인기
              </span>
            </div>
          </div>
        </div>
      </section>

      <BoltMarquee />

      {/* ── Menu ── */}
      <section id="menu" className="scroll-mt-16 py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-12">
            <h2 className="font-[family-name:var(--font-bolt-display)] text-5xl text-[#111] md:text-6xl">
              MENU
            </h2>
            <p className="mt-3 font-medium text-[#111]/60">달지 않으면 섭섭한 시그니처들.</p>
          </MotionReveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {MENU.map((m, i) => (
              <MotionReveal key={m.name} delay={(i % 3) * 0.06}>
                <div
                  className="group flex h-full flex-col border-[3px] border-[#111] p-6 shadow-[5px_5px_0_0_#111] transition-transform hover:-translate-y-1"
                  style={{ background: m.bg, color: m.fg }}
                >
                  <span className="text-5xl">{m.emoji}</span>
                  <h3 className="mt-4 font-[family-name:var(--font-bolt-display)] text-2xl">{m.name}</h3>
                  <p className="mt-1 text-sm opacity-80">{m.desc}</p>
                  <div className="mt-5 flex items-center justify-between border-t-2 pt-3" style={{ borderColor: m.fg }}>
                    <span className="text-sm font-bold opacity-70">250ml / ea</span>
                    <span className="font-[family-name:var(--font-bolt-display)] text-xl">{m.price}</span>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Build (interactive) ── */}
      <section id="build" className="scroll-mt-16 border-y-[3px] border-[#111] bg-[#4CAF50] py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-12">
            <h2 className="font-[family-name:var(--font-bolt-display)] text-5xl text-[#FFFCF2] md:text-6xl">
              BUILD YOUR CUP
            </h2>
            <p className="mt-3 font-bold text-[#FFFCF2]/90">
              베이스 → 우유 → 토핑. 고르는 대로 컵이 채워지고 가격이 딱 나와요.
            </p>
          </MotionReveal>
          <MotionReveal>
            <div className="border-[3px] border-[#111] bg-[#FFFCF2] p-6 shadow-[8px_8px_0_0_#111] md:p-10">
              <DrinkBuilder />
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* ── Shop / Loyalty ── */}
      <section id="shop" className="scroll-mt-16 py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-6 md:grid-cols-2 md:gap-14">
          <MotionReveal>
            <span className="inline-block rotate-1 border-[3px] border-[#111] bg-[#FFE01B] px-3 py-1 text-sm font-bold text-[#111] shadow-[3px_3px_0_0_#111]">
              LOYALTY
            </span>
            <h2 className="mt-5 font-[family-name:var(--font-bolt-display)] text-5xl text-[#111] md:text-6xl">
              도장 모으면
              <br />
              공짜 한 잔.
            </h2>
            <p className="mt-5 max-w-md font-medium text-[#111]/70">
              앱도 회원가입도 없어요. 올 때마다 도장 하나, 열 개 모으면 아무 음료나 무료. 눌러서
              직접 찍어보세요.
            </p>
          </MotionReveal>
          <MotionReveal delay={0.1}>
            <PunchCard />
          </MotionReveal>
        </div>
      </section>

      {/* ── Visit ── */}
      <section id="visit" className="scroll-mt-16 border-t-[3px] border-[#111] bg-[#111] py-20 text-[#FFFCF2] md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-10">
            <h2 className="font-[family-name:var(--font-bolt-display)] text-5xl md:text-6xl">VISIT</h2>
          </MotionReveal>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { k: "주소", v: "서울 마포구 어딘가 3-14, 1층", bg: "#2B4DFF" },
              { k: "영업시간", v: "매일 11:00 – 23:00 (연중무휴)", bg: "#FF5FA2" },
              { k: "인스타", v: "@bolt.bean", bg: "#FFE01B", dark: true },
            ].map((c) => (
              <MotionReveal key={c.k}>
                <div
                  className="border-[3px] border-[#FFFCF2] p-7 shadow-[6px_6px_0_0_#FFFCF2]"
                  style={{ background: c.bg, color: c.dark ? "#111" : "#FFFCF2" }}
                >
                  <p className="font-[family-name:var(--font-bolt-display)] text-sm uppercase opacity-70">
                    {c.k}
                  </p>
                  <p className="mt-2 text-lg font-bold">{c.v}</p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
