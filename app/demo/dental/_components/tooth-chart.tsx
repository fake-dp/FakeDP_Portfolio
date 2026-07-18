"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Region = { id: string; name: string; teeth: number[] | "all"; symptoms: string[]; care: string };

const REGIONS: Region[] = [
  { id: "front", name: "앞니", teeth: [4, 5, 6, 7], symptoms: ["시림", "착색·변색", "벌어짐"], care: "심미치료 · 라미네이트" },
  { id: "molar", name: "어금니", teeth: [1, 2, 3, 8, 9, 10], symptoms: ["충치", "씹을 때 통증", "깨짐"], care: "충치·신경치료 · 크라운" },
  { id: "wisdom", name: "사랑니", teeth: [0, 11], symptoms: ["잇몸 부음", "반복되는 통증", "입 벌리기 불편"], care: "사랑니 발치" },
  { id: "gum", name: "잇몸", teeth: [], symptoms: ["붓고 피가 남", "이가 시림", "입냄새"], care: "잇몸치료 · 스케일링" },
  { id: "all", name: "전체 검진", teeth: "all", symptoms: ["정기검진", "예방 관리", "치아 클리닝"], care: "구강검진 · 스케일링" },
];

// U자 상악 치열: 12개 치아 위치 계산
const TEETH = Array.from({ length: 12 }, (_, i) => {
  const t = i / 11;
  const x = 34 + t * 252;
  const y = 34 + 118 * (1 - 4 * (t - 0.5) ** 2);
  return { i, x, y };
});

export function ToothChart() {
  const [sel, setSel] = useState("molar");
  const r = REGIONS.find((x) => x.id === sel)!;
  const isOn = (i: number) => r.teeth === "all" || (Array.isArray(r.teeth) && r.teeth.includes(i));

  return (
    <div className="grid items-center gap-8 rounded-3xl border border-[#E4EBE9] bg-white p-6 shadow-[0_24px_50px_-32px_rgba(18,179,166,0.35)] md:grid-cols-[320px_1fr] md:p-8">
      {/* 치열 그림 */}
      <div className="mx-auto w-full max-w-[320px]">
        <svg viewBox="0 0 320 190" className="w-full" role="img" aria-label="치아 부위 선택">
          {/* 잇몸 아치 */}
          <path
            d="M28 40 Q160 210 292 40"
            fill="none"
            stroke={sel === "gum" ? "#FF8F6B" : "#F0DAD3"}
            strokeWidth={sel === "gum" ? 16 : 12}
            strokeLinecap="round"
            className="cursor-pointer transition-all"
            onClick={() => setSel("gum")}
          />
          {/* 치아 */}
          {TEETH.map((tooth) => {
            const region = REGIONS.find(
              (rg) => Array.isArray(rg.teeth) && rg.teeth.includes(tooth.i),
            );
            const on = isOn(tooth.i);
            return (
              <rect
                key={tooth.i}
                x={tooth.x - 9}
                y={tooth.y - 11}
                width={18}
                height={22}
                rx={7}
                fill={on ? "#12B3A6" : "#FFFFFF"}
                stroke={on ? "#0E9488" : "#CBD9D6"}
                strokeWidth={2}
                className="cursor-pointer transition-colors"
                onClick={() => region && setSel(region.id)}
              />
            );
          })}
        </svg>
      </div>

      {/* 부위 칩 + 결과 */}
      <div>
        <p className="mb-3 text-sm font-bold text-[#93A29F]">어디가 불편하세요?</p>
        <div className="mb-6 flex flex-wrap gap-2">
          {REGIONS.map((x) => (
            <button
              key={x.id}
              onClick={() => setSel(x.id)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                sel === x.id
                  ? "border-[#12B3A6] bg-[#12B3A6] text-white"
                  : "border-[#E4EBE9] text-[#4A5957] hover:border-[#9FD8D1]",
              )}
            >
              {x.name}
            </button>
          ))}
        </div>

        <div className="rounded-2xl bg-[#F1F7F5] p-6">
          <span className="inline-block rounded-full bg-[#E4F6F3] px-3 py-1 text-sm font-bold text-[#0E9488]">
            {r.care}
          </span>
          <p className="mt-4 text-sm font-bold text-[#93A29F]">이런 증상이 있다면</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {r.symptoms.map((s) => (
              <span key={s} className="rounded-lg border border-[#DCE7E4] bg-white px-3 py-1.5 text-sm">
                {s}
              </span>
            ))}
          </div>
          <a
            href="#booking"
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#0E9488] hover:underline"
          >
            {r.name} 진료 예약하기 <ArrowRight className="size-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
