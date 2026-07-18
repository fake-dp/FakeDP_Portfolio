"use client";

import { useState } from "react";
import { Plus, Check } from "lucide-react";
import { cn } from "@/lib/utils";

type Item = { id: string; name: string; cat: string; price: number };

const ITEMS: Item[] = [
  { id: "toning", name: "레이저 토닝", cat: "색소·잡티", price: 150000 },
  { id: "ulthera", name: "울쎄라 리프팅", cat: "탄력", price: 800000 },
  { id: "thermage", name: "써마지 FLX", cat: "탄력", price: 1200000 },
  { id: "botox", name: "보톡스 (1부위)", cat: "주름", price: 90000 },
  { id: "filler", name: "필러 (1cc)", cat: "볼륨", price: 350000 },
  { id: "booster", name: "스킨부스터", cat: "물광·재생", price: 250000 },
  { id: "acne", name: "여드름·모공 케어", cat: "트러블", price: 120000 },
  { id: "aqua", name: "아쿠아필", cat: "각질·정돈", price: 100000 },
];

const won = (n: number) => n.toLocaleString("ko-KR");

export function PackageBuilder() {
  const [sel, setSel] = useState<string[]>(["toning", "booster"]);
  const toggle = (id: string) =>
    setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const chosen = ITEMS.filter((i) => sel.includes(i.id));
  const total = chosen.reduce((s, i) => s + i.price, 0);
  const discounted = Math.round(total * (chosen.length >= 3 ? 0.85 : chosen.length >= 2 ? 0.92 : 1));

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      {/* 시술 목록 */}
      <div className="grid gap-3 sm:grid-cols-2">
        {ITEMS.map((it) => {
          const on = sel.includes(it.id);
          return (
            <button
              key={it.id}
              onClick={() => toggle(it.id)}
              className={cn(
                "flex items-center justify-between gap-3 border p-5 text-left transition-colors",
                on ? "border-[#C8A96B] bg-[#C8A96B]/10" : "border-[#322A20] bg-[#1E1913] hover:border-[#5A4C36]",
              )}
            >
              <div>
                <p className="text-xs tracking-wide text-[#8F8574]">{it.cat}</p>
                <p className="mt-1 text-[#F2EBE0]">{it.name}</p>
                <p className="mt-1 text-sm text-[#A99E8D]">{won(it.price)}원~</p>
              </div>
              <span
                className={cn(
                  "grid size-8 shrink-0 place-items-center rounded-full border transition-colors",
                  on ? "border-[#C8A96B] bg-[#C8A96B] text-[#16120E]" : "border-[#3E3527] text-[#8F8574]",
                )}
              >
                {on ? <Check className="size-4" /> : <Plus className="size-4" />}
              </span>
            </button>
          );
        })}
      </div>

      {/* 나만의 패키지 요약 */}
      <div className="lg:sticky lg:top-24 lg:self-start">
        <div className="border border-[#3E3527] bg-[#16120E] p-6">
          <p className="font-[family-name:var(--font-eclat-serif)] text-lg text-[#F2EBE0]">
            나만의 케어 패키지
          </p>
          <div className="mt-4 min-h-[80px] space-y-2">
            {chosen.length === 0 ? (
              <p className="py-6 text-center text-sm text-[#7C7365]">시술을 담아보세요</p>
            ) : (
              chosen.map((i) => (
                <div key={i.id} className="flex justify-between text-sm">
                  <span className="text-[#C3B8A6]">{i.name}</span>
                  <span className="text-[#A99E8D]">{won(i.price)}</span>
                </div>
              ))
            )}
          </div>
          <div className="mt-4 border-t border-[#2A231B] pt-4">
            {chosen.length >= 2 && (
              <div className="mb-1 flex justify-between text-sm text-[#C8A96B]">
                <span>패키지 할인</span>
                <span>-{chosen.length >= 3 ? "15" : "8"}%</span>
              </div>
            )}
            <div className="flex items-baseline justify-between">
              <span className="text-[#A99E8D]">예상 견적</span>
              <span className="font-[family-name:var(--font-eclat-serif)] text-2xl text-[#F2EBE0]">
                {won(discounted)}원
              </span>
            </div>
          </div>
          <a
            href="#booking"
            className="mt-5 block bg-[#C8A96B] py-3 text-center text-sm tracking-[0.1em] text-[#16120E] transition-colors hover:bg-[#d8bd82]"
          >
            이 구성으로 상담 예약
          </a>
          <p className="mt-3 text-center text-[11px] text-[#7C7365]">
            * 실제 견적은 상담 후 확정됩니다 (데모)
          </p>
        </div>
      </div>
    </div>
  );
}
