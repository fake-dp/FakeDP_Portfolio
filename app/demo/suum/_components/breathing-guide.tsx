"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const PHASE = 4000; // 들숨 4초 · 날숨 4초

export function BreathingGuide() {
  const [playing, setPlaying] = useState(true);
  const [inhale, setInhale] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setInhale((v) => !v), PHASE);
    return () => clearInterval(id);
  }, [playing]);

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="relative grid size-64 place-items-center sm:size-72">
        {/* 바깥 링들 */}
        <motion.span
          className="absolute rounded-full border border-[#B6BCA6]"
          animate={{ scale: playing && inhale ? 1 : 0.62, opacity: playing && inhale ? 0.4 : 0.15 }}
          transition={{ duration: PHASE / 1000, ease: "easeInOut" }}
          style={{ width: "100%", height: "100%" }}
        />
        <motion.span
          className="absolute rounded-full border border-[#9AA286]"
          animate={{ scale: playing && inhale ? 0.85 : 0.5 }}
          transition={{ duration: PHASE / 1000, ease: "easeInOut" }}
          style={{ width: "100%", height: "100%" }}
        />
        {/* 채워진 원 */}
        <motion.span
          className="rounded-full bg-[#78826A]"
          animate={{ scale: playing && inhale ? 1 : 0.55 }}
          transition={{ duration: PHASE / 1000, ease: "easeInOut" }}
          style={{ width: "44%", height: "44%" }}
        />
        {/* 문구 */}
        <span className="absolute font-[family-name:var(--font-suum-serif)] text-lg tracking-[0.2em] text-[#F2EFE9]">
          {playing ? (inhale ? "들이쉬고" : "내쉬고") : "호흡"}
        </span>
      </div>

      <button
        onClick={() => setPlaying((v) => !v)}
        className={cn(
          "rounded-full border px-6 py-2 text-sm tracking-wide transition-colors",
          playing
            ? "border-[#C4BFB2] text-[#8A857A] hover:border-[#78826A] hover:text-[#78826A]"
            : "border-[#78826A] bg-[#78826A] text-[#F2EFE9]",
        )}
      >
        {playing ? "잠시 멈춤" : "다시 호흡하기"}
      </button>
    </div>
  );
}
