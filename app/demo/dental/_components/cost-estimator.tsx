"use client";

import { useState } from "react";
import { Plus, Check, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

type Tx = { id: string; name: string; note: string; min: number; max: number; insured?: boolean };

const TX: Tx[] = [
  { id: "scaling", name: "스케일링", note: "1회", min: 15000, max: 25000, insured: true },
  { id: "caries", name: "충치 치료 (레진)", note: "치아 1개", min: 80000, max: 150000 },
  { id: "nerve", name: "신경 치료", note: "치아 1개", min: 100000, max: 200000 },
  { id: "crown", name: "크라운 (지르코니아)", note: "치아 1개", min: 400000, max: 600000 },
  { id: "implant", name: "임플란트", note: "1개, 뼈이식 별도", min: 900000, max: 1500000 },
  { id: "wisdom", name: "사랑니 발치", note: "난이도별", min: 50000, max: 200000 },
];

const won = (n: number) => n.toLocaleString("ko-KR");

export function CostEstimator() {
  const [sel, setSel] = useState<string[]>(["scaling", "caries"]);
  const toggle = (id: string) =>
    setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const chosen = TX.filter((t) => sel.includes(t.id));
  const min = chosen.reduce((s, t) => s + t.min, 0);
  const max = chosen.reduce((s, t) => s + t.max, 0);

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <div className="grid gap-3 sm:grid-cols-2">
        {TX.map((t) => {
          const on = sel.includes(t.id);
          return (
            <button
              key={t.id}
              onClick={() => toggle(t.id)}
              className={cn(
                "flex items-start justify-between gap-3 rounded-2xl border p-5 text-left transition-colors",
                on ? "border-[#12B3A6] bg-[#E4F6F3]" : "border-[#E4EBE9] bg-white hover:border-[#9FD8D1]",
              )}
            >
              <div>
                <div className="flex items-center gap-1.5">
                  <p className="font-bold">{t.name}</p>
                  {t.insured && (
                    <span className="rounded bg-[#E4F6F3] px-1.5 py-0.5 text-[10px] font-bold text-[#0E9488]">
                      보험
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-xs text-[#93A29F]">{t.note}</p>
                <p className="mt-1.5 text-sm text-[#4A5957]">
                  {won(t.min)} ~ {won(t.max)}원
                </p>
              </div>
              <span
                className={cn(
                  "grid size-8 shrink-0 place-items-center rounded-full border transition-colors",
                  on ? "border-[#12B3A6] bg-[#12B3A6] text-white" : "border-[#D5E0DD] text-[#93A29F]",
                )}
              >
                {on ? <Check className="size-4" /> : <Plus className="size-4" />}
              </span>
            </button>
          );
        })}
      </div>

      {/* 예상 비용 요약 */}
      <div className="lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-2xl border border-[#12B3A6]/30 bg-white p-6 shadow-[0_24px_50px_-32px_rgba(18,179,166,0.4)]">
          <p className="flex items-center gap-1.5 font-bold">
            <ShieldCheck className="size-5 text-[#12B3A6]" /> 예상 진료비
          </p>
          <div className="mt-4 min-h-[64px] space-y-1.5">
            {chosen.length === 0 ? (
              <p className="py-4 text-center text-sm text-[#93A29F]">항목을 선택하세요</p>
            ) : (
              chosen.map((t) => (
                <div key={t.id} className="flex justify-between text-sm">
                  <span className="text-[#4A5957]">{t.name}</span>
                  <span className="text-[#93A29F]">
                    {won(t.min)}~
                  </span>
                </div>
              ))
            )}
          </div>
          <div className="mt-4 border-t border-[#EAF0EE] pt-4">
            <p className="text-sm text-[#93A29F]">예상 범위</p>
            <p className="mt-1 text-2xl font-extrabold text-[#0E9488]">
              {won(min)} ~ {won(max)}원
            </p>
          </div>
          <div className="mt-4 rounded-xl bg-[#F1F7F5] p-3 text-xs leading-relaxed text-[#5D6B69]">
            비용을 <b className="text-[#0E9488]">미리, 투명하게</b> 안내합니다. 과잉진료 없이 꼭 필요한
            치료만 권해드려요. (실제 비용은 검진 후 확정)
          </div>
          <a
            href="#booking"
            className="mt-4 block rounded-full bg-[#12B3A6] py-3 text-center text-sm font-bold text-white transition-colors hover:bg-[#0E9488]"
          >
            이 내역으로 상담 예약
          </a>
        </div>
      </div>
    </div>
  );
}
