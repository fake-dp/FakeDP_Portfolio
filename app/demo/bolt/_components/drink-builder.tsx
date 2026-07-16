"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { useCart } from "./cart-context";

type Opt = { id: string; name: string; price: number; color: string };

const BASES: Opt[] = [
  { id: "espresso", name: "에스프레소", price: 4000, color: "#111" },
  { id: "matcha", name: "말차", price: 5000, color: "#4CAF50" },
  { id: "cocoa", name: "다크 코코아", price: 5000, color: "#6B4226" },
  { id: "strawberry", name: "딸기", price: 5500, color: "#FF5FA2" },
];
const MILKS: Opt[] = [
  { id: "regular", name: "일반 우유", price: 0, color: "#FFFCF2" },
  { id: "oat", name: "오트 우유", price: 500, color: "#E7C9A0" },
  { id: "none", name: "우유 없이", price: 0, color: "#DDD" },
];
const TOPPINGS: Opt[] = [
  { id: "whip", name: "휘핑", price: 700, color: "#FFFCF2" },
  { id: "pearl", name: "펄", price: 800, color: "#111" },
  { id: "crunch", name: "크런치", price: 700, color: "#FFE01B" },
  { id: "shot", name: "샷 추가", price: 500, color: "#6B4226" },
];

function OptButton({
  opt,
  active,
  onClick,
}: {
  opt: Opt;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center gap-2 border-[3px] border-[#111] px-4 py-2.5 text-sm font-bold transition-transform",
        active
          ? "translate-x-0.5 translate-y-0.5 bg-[#2B4DFF] text-[#FFFCF2] shadow-none"
          : "bg-[#FFFCF2] text-[#111] shadow-[3px_3px_0_0_#111] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_0_#111]",
      )}
    >
      <span
        className="size-3 rounded-full border-2 border-[#111]"
        style={{ background: opt.color }}
      />
      {opt.name}
      {opt.price > 0 && (
        <span className={cn("text-xs", active ? "text-[#FFFCF2]/70" : "text-[#111]/50")}>
          +{opt.price.toLocaleString("ko-KR")}
        </span>
      )}
    </button>
  );
}

export function DrinkBuilder() {
  const { add } = useCart();
  const [base, setBase] = useState(BASES[0].id);
  const [milk, setMilk] = useState(MILKS[0].id);
  const [tops, setTops] = useState<string[]>([]);

  const baseOpt = BASES.find((b) => b.id === base)!;
  const milkOpt = MILKS.find((m) => m.id === milk)!;
  const topOpts = TOPPINGS.filter((t) => tops.includes(t.id));
  const total = baseOpt.price + milkOpt.price + topOpts.reduce((s, t) => s + t.price, 0);

  const toggleTop = (id: string) =>
    setTops((t) => (t.includes(id) ? t.filter((x) => x !== id) : [...t, id]));

  const drinkName = [
    baseOpt.name,
    milkOpt.id !== "none" ? milkOpt.name : null,
    ...topOpts.map((t) => t.name),
  ]
    .filter(Boolean)
    .join(" · ");

  const addToCart = () =>
    add({ key: `drink:${base}|${milk}|${tops.slice().sort().join(",")}`, name: drinkName, price: total });

  return (
    <div className="grid gap-8 md:grid-cols-[1fr_320px]">
      {/* 옵션 */}
      <div className="flex flex-col gap-7">
        <div>
          <p className="mb-3 font-[family-name:var(--font-bolt-display)] text-sm uppercase tracking-wide text-[#111]/60">
            1 · 베이스
          </p>
          <div className="flex flex-wrap gap-3">
            {BASES.map((o) => (
              <OptButton key={o.id} opt={o} active={base === o.id} onClick={() => setBase(o.id)} />
            ))}
          </div>
        </div>
        <div>
          <p className="mb-3 font-[family-name:var(--font-bolt-display)] text-sm uppercase tracking-wide text-[#111]/60">
            2 · 우유
          </p>
          <div className="flex flex-wrap gap-3">
            {MILKS.map((o) => (
              <OptButton key={o.id} opt={o} active={milk === o.id} onClick={() => setMilk(o.id)} />
            ))}
          </div>
        </div>
        <div>
          <p className="mb-3 font-[family-name:var(--font-bolt-display)] text-sm uppercase tracking-wide text-[#111]/60">
            3 · 토핑 (여러 개)
          </p>
          <div className="flex flex-wrap gap-3">
            {TOPPINGS.map((o) => (
              <OptButton key={o.id} opt={o} active={tops.includes(o.id)} onClick={() => toggleTop(o.id)} />
            ))}
          </div>
        </div>
      </div>

      {/* 미리보기 컵 + 합계 */}
      <div className="border-[3px] border-[#111] bg-[#FFE01B] p-6 shadow-[6px_6px_0_0_#111]">
        <div className="mx-auto flex h-40 w-28 flex-col justify-end overflow-hidden rounded-b-[14px] rounded-t-md border-[3px] border-[#111] bg-[#FFFCF2]">
          {/* 층층이 쌓이는 음료 */}
          <div className="flex-1" />
          {topOpts.map((t) => (
            <div key={t.id} className="h-3" style={{ background: t.color }} />
          ))}
          <div className="h-6" style={{ background: milkOpt.color }} />
          <div className="h-16" style={{ background: baseOpt.color }} />
        </div>
        <p className="mt-4 text-center text-sm font-bold text-[#111]">
          {baseOpt.name}
          {milkOpt.id !== "none" && ` · ${milkOpt.name}`}
          {topOpts.length > 0 && ` · ${topOpts.map((t) => t.name).join("·")}`}
        </p>
        <div className="mt-4 flex items-center justify-between border-t-2 border-[#111] pt-4">
          <span className="font-bold text-[#111]">합계</span>
          <span className="font-[family-name:var(--font-bolt-display)] text-2xl text-[#111]">
            {total.toLocaleString("ko-KR")}원
          </span>
        </div>
        <button
          onClick={addToCart}
          className="mt-4 w-full border-[3px] border-[#111] bg-[#2B4DFF] py-3 font-bold text-[#FFFCF2] shadow-[3px_3px_0_0_#111] transition-transform hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_0_#111]"
        >
          이 조합으로 담기
        </button>
      </div>
    </div>
  );
}
