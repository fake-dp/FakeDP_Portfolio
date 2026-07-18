"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const PLANS = [
  {
    name: "베이직",
    desc: "자유 운동 + 그룹 클래스 주 2회",
    monthly: 89000,
    annual: 74000,
    perks: ["헬스장 자유 이용", "그룹 클래스 주 2회", "락커 이용", "샤워실 이용"],
  },
  {
    name: "프리미엄",
    desc: "무제한 클래스 + 인바디",
    monthly: 129000,
    annual: 107000,
    perks: ["무제한 그룹 클래스", "월 1회 인바디", "운동 프로그램 제공", "락커 이용"],
    featured: true,
  },
  {
    name: "VIP",
    desc: "PT 포함 프리미엄 올인원",
    monthly: 259000,
    annual: 215000,
    perks: ["프리미엄 전체", "PT 월 4회", "식단 코칭", "전용 락커"],
  },
];

const won = (n: number) => n.toLocaleString("ko-KR");

export function Pricing() {
  const [annual, setAnnual] = useState(false);

  return (
    <div className="flex flex-col gap-8">
      {/* 토글 */}
      <div className="flex items-center justify-center gap-4">
        <span className={cn("text-sm font-bold", !annual ? "text-white" : "text-white/40")}>
          월간
        </span>
        <button
          onClick={() => setAnnual((v) => !v)}
          className="relative h-8 w-16 rounded-full border border-white/15 bg-[#141417]"
          aria-label="결제 주기 전환"
        >
          <span
            className={cn(
              "absolute top-1 size-6 rounded-full bg-[#C7F73E] transition-all",
              annual ? "left-9" : "left-1",
            )}
          />
        </button>
        <span className={cn("text-sm font-bold", annual ? "text-white" : "text-white/40")}>
          연간 <span className="text-[#C7F73E]">2개월 무료</span>
        </span>
      </div>

      {/* 플랜 3종 */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {PLANS.map((p) => (
          <div
            key={p.name}
            className={cn(
              "flex flex-col gap-6 rounded-3xl border p-8",
              p.featured
                ? "border-[#C7F73E] bg-[#141417]"
                : "border-white/10 bg-[#141417]",
            )}
          >
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-sm uppercase tracking-[0.2em] text-white/50">
                  {p.name}
                </span>
                {p.featured && (
                  <span className="rounded-full bg-[#C7F73E] px-2.5 py-0.5 text-xs font-bold text-[#0B0B0D]">
                    인기
                  </span>
                )}
              </div>
              <div className="flex items-baseline gap-1">
                <span className="font-[family-name:var(--font-fitness)] text-4xl text-white tabular-nums">
                  ₩{won(annual ? p.annual : p.monthly)}
                </span>
                <span className="text-sm text-white/50">/월</span>
              </div>
              <p className="text-sm text-white/50">{p.desc}</p>
            </div>

            <ul className="flex flex-1 flex-col gap-3">
              {p.perks.map((perk) => (
                <li key={perk} className="flex items-start gap-2 text-sm text-white/80">
                  <Check className="mt-0.5 size-4 shrink-0 text-[#C7F73E]" strokeWidth={2.5} />
                  {perk}
                </li>
              ))}
            </ul>

            <button
              className={cn(
                "rounded-full py-3 text-sm font-bold transition-colors",
                p.featured
                  ? "bg-[#C7F73E] text-[#0B0B0D] hover:bg-[#b4e62e]"
                  : "border border-white/20 text-white hover:border-[#C7F73E] hover:text-[#C7F73E]",
              )}
            >
              시작하기
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
