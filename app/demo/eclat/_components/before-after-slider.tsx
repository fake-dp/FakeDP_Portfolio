"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

// 드래그 Before/After. before는 CSS 필터로 '칙칙한 피부'를 연출, 드래그하면 글로우가 드러남.
export function BeforeAfterSlider({ src, className }: { src: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(52);

  const move = (clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos(Math.max(2, Math.min(98, ((clientX - r.left) / r.width) * 100)));
  };

  return (
    <div
      ref={ref}
      className={`relative touch-none select-none overflow-hidden ${className ?? ""}`}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        move(e.clientX);
      }}
      onPointerMove={(e) => {
        if (e.buttons === 1) move(e.clientX);
      }}
    >
      {/* AFTER (원본, 아래 레이어) */}
      <Image src={src} alt="시술 후" fill sizes="(max-width:768px) 100vw, 560px" className="object-cover" />
      <span className="absolute right-4 top-4 z-10 bg-[#C8A96B] px-2.5 py-1 text-[11px] tracking-[0.2em] text-[#16120E]">
        AFTER
      </span>

      {/* BEFORE (필터, 위 레이어 · 드래그로 클립) */}
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image
          src={src}
          alt="시술 전"
          fill
          sizes="(max-width:768px) 100vw, 560px"
          className="object-cover [filter:brightness(0.8)_contrast(0.9)_saturate(0.6)_sepia(0.18)]"
        />
        <div className="absolute inset-0 bg-[#2A2018]/25" />
        <span className="absolute left-4 top-4 bg-[#16120E]/70 px-2.5 py-1 text-[11px] tracking-[0.2em] text-[#F2EBE0]">
          BEFORE
        </span>
      </div>

      {/* 구분선 + 핸들 */}
      <div className="pointer-events-none absolute inset-y-0 z-10 -ml-px w-0.5 bg-[#F2EBE0]" style={{ left: `${pos}%` }}>
        <div className="absolute top-1/2 left-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#F2EBE0] bg-[#16120E]/60 text-[#F2EBE0] backdrop-blur">
          <ChevronLeft className="size-4" />
          <ChevronRight className="size-4" />
        </div>
      </div>
    </div>
  );
}
