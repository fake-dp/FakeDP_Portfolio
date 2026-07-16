"use client";

import { MotionReveal } from "@/components/common/motion-reveal";
import { useCart } from "./cart-context";

const MENU: {
  emoji: string;
  name: string;
  desc: string;
  price: number;
  bg: string;
  fg: string;
  tag?: string;
}[] = [
  { emoji: "☕", name: "볼트 라떼", desc: "진한 샷 + 벨벳 우유", price: 5000, bg: "#2B4DFF", fg: "#FFFCF2" },
  { emoji: "🧋", name: "흑당 밀크티", desc: "쫀득 펄 듬뿍", price: 5500, bg: "#FFE01B", fg: "#111", tag: "인기 1위" },
  { emoji: "🍓", name: "딸기 크림", desc: "생딸기 + 크림 폭탄", price: 6000, bg: "#FF5FA2", fg: "#111", tag: "NEW" },
  { emoji: "🍰", name: "빈 케이크", desc: "묵직한 초코 파운드", price: 5500, bg: "#111", fg: "#FFFCF2" },
  { emoji: "🥐", name: "소금 크루아상", desc: "겉바속촉 버터결", price: 4500, bg: "#4CAF50", fg: "#FFFCF2" },
  { emoji: "🍪", name: "빅 청키 쿠키", desc: "손바닥만 한 사이즈", price: 4000, bg: "#FF7A2F", fg: "#111" },
];

export function BoltMenu() {
  const { add } = useCart();

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {MENU.map((m, i) => (
        <MotionReveal key={m.name} delay={(i % 3) * 0.06}>
          <div
            className="relative flex h-full flex-col border-[3px] border-[#111] p-6 shadow-[5px_5px_0_0_#111] transition-transform duration-150 hover:-translate-x-0.5 hover:-translate-y-1 hover:shadow-[7px_9px_0_0_#111]"
            style={{ background: m.bg, color: m.fg }}
          >
            {m.tag && (
              <span className="absolute -right-2 -top-3 rotate-3 border-[3px] border-[#111] bg-[#FFFCF2] px-2 py-0.5 text-xs font-bold text-[#111] shadow-[2px_2px_0_0_#111]">
                {m.tag}
              </span>
            )}
            <span className="text-5xl">{m.emoji}</span>
            <h3 className="mt-4 font-[family-name:var(--font-bolt-display)] text-2xl">{m.name}</h3>
            <p className="mt-1 text-sm opacity-80">{m.desc}</p>
            <div className="mt-5 flex items-center justify-between border-t-2 pt-3" style={{ borderColor: m.fg }}>
              <span className="font-[family-name:var(--font-bolt-display)] text-xl">
                {m.price.toLocaleString("ko-KR")}
              </span>
              <button
                onClick={() => add({ key: `menu:${m.name}`, name: m.name, price: m.price })}
                className="border-[3px] px-3 py-1.5 text-sm font-bold shadow-[3px_3px_0_0_currentColor] transition-transform hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_0_currentColor]"
                style={{ borderColor: m.fg, background: m.fg, color: m.bg }}
              >
                담기 +
              </button>
            </div>
          </div>
        </MotionReveal>
      ))}
    </div>
  );
}
