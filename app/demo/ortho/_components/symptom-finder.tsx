"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Part = { id: string; name: string; x: number; y: number; symptoms: string[]; clinic: string };

// 좌표는 아래 인체 실루엣 SVG(viewBox 0 0 120 240) 기준
const PARTS: Part[] = [
  { id: "neck", name: "목", x: 60, y: 40, symptoms: ["목 디스크", "일자목·거북목", "팔 저림"], clinic: "척추 클리닉" },
  { id: "shoulder", name: "어깨", x: 40, y: 62, symptoms: ["오십견", "회전근개 파열", "석회성 건염"], clinic: "관절 클리닉" },
  { id: "back", name: "허리", x: 60, y: 108, symptoms: ["허리 디스크", "척추관 협착증", "좌골신경통"], clinic: "척추 클리닉" },
  { id: "wrist", name: "손목·손", x: 30, y: 128, symptoms: ["손목터널 증후군", "건초염", "방아쇠 수지"], clinic: "관절 클리닉" },
  { id: "knee", name: "무릎", x: 50, y: 176, symptoms: ["연골 손상", "십자인대 파열", "퇴행성 관절염"], clinic: "관절 클리닉" },
  { id: "ankle", name: "발목·발", x: 50, y: 224, symptoms: ["발목 염좌", "족저근막염", "아킬레스건염"], clinic: "스포츠 손상" },
];

export function SymptomFinder() {
  const [sel, setSel] = useState("back");
  const part = PARTS.find((p) => p.id === sel)!;

  return (
    <div className="grid items-center gap-8 rounded-3xl border border-[#E3ECF6] bg-white p-6 shadow-[0_20px_50px_-32px_rgba(18,59,122,0.35)] md:grid-cols-[280px_1fr] md:p-8">
      {/* 인체 실루엣 + 부위 마커 */}
      <div className="relative mx-auto w-full max-w-[240px]">
        <svg viewBox="0 0 120 244" className="w-full" role="img" aria-label="부위 선택 인체 그림">
          {/* 실루엣 */}
          <g fill="#EAF1FB" stroke="#CFE0F5" strokeWidth="1.5">
            <circle cx="60" cy="22" r="14" />
            <rect x="46" y="36" width="28" height="8" rx="4" />
            <path d="M42 44 h36 a10 10 0 0 1 10 10 v30 a8 8 0 0 1 -8 8 h-4 v40 a6 6 0 0 1 -6 6 h-28 a6 6 0 0 1 -6 -6 v-40 h-4 a8 8 0 0 1 -8 -8 v-30 a10 10 0 0 1 10 -10 Z" />
            <rect x="46" y="140" width="12" height="80" rx="6" />
            <rect x="62" y="140" width="12" height="80" rx="6" />
            <rect x="18" y="52" width="10" height="72" rx="5" />
            <rect x="92" y="52" width="10" height="72" rx="5" />
          </g>
          {/* 마커들 */}
          {PARTS.map((p) => {
            const on = sel === p.id;
            return (
              <g key={p.id} onClick={() => setSel(p.id)} className="cursor-pointer">
                {on && <circle cx={p.x} cy={p.y} r="11" fill="#1E63D6" opacity="0.18" />}
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={on ? 6 : 4.5}
                  fill={on ? "#1E63D6" : "#9DB8DE"}
                  stroke="#fff"
                  strokeWidth="1.5"
                />
              </g>
            );
          })}
        </svg>
      </div>

      {/* 부위 칩 + 결과 */}
      <div>
        <p className="mb-3 text-sm font-bold text-[#8A97AC]">어디가 불편하세요?</p>
        <div className="mb-6 flex flex-wrap gap-2">
          {PARTS.map((p) => (
            <button
              key={p.id}
              onClick={() => setSel(p.id)}
              className={cn(
                "rounded-lg border px-4 py-2 text-sm font-medium transition-colors",
                sel === p.id
                  ? "border-[#1E63D6] bg-[#1E63D6] text-white"
                  : "border-[#E3ECF6] bg-white text-[#41506A] hover:border-[#B9CEEA]",
              )}
            >
              {p.name}
            </button>
          ))}
        </div>

        <div className="rounded-2xl bg-[#F4F8FD] p-6">
          <span className="inline-block rounded-full bg-[#E9F1FC] px-3 py-1 text-sm font-bold text-[#1E63D6]">
            {part.clinic}
          </span>
          <p className="mt-4 text-sm font-bold text-[#8A97AC]">이런 증상이 있다면</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {part.symptoms.map((s) => (
              <span key={s} className="rounded-lg border border-[#DCE7F6] bg-white px-3 py-1.5 text-sm text-[#16233B]">
                {s}
              </span>
            ))}
          </div>
          <a
            href="#booking"
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#1E63D6] hover:underline"
          >
            {part.name} 진료 예약하기 <ArrowRight className="size-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
