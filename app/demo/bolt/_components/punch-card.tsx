"use client";

import { useState } from "react";
import { Coffee, Gift } from "lucide-react";
import { cn } from "@/lib/utils";

const TOTAL = 10;

export function PunchCard() {
  const [stamps, setStamps] = useState(3);
  const done = stamps >= TOTAL;

  return (
    <div className="border-[3px] border-[#111] bg-[#FFFCF2] p-6 shadow-[6px_6px_0_0_#111] sm:p-8">
      <div className="mb-5 flex items-center justify-between">
        <p className="font-[family-name:var(--font-bolt-display)] text-lg text-[#111]">
          도장 10개 = 한 잔 무료
        </p>
        <span className="border-2 border-[#111] bg-[#FFE01B] px-2 py-0.5 text-sm font-bold text-[#111]">
          {stamps}/{TOTAL}
        </span>
      </div>

      <div className="grid grid-cols-5 gap-3">
        {Array.from({ length: TOTAL }).map((_, i) => {
          const filled = i < stamps;
          const isReward = i === TOTAL - 1;
          return (
            <div
              key={i}
              className={cn(
                "grid aspect-square place-items-center border-[3px] border-[#111] transition-colors",
                filled
                  ? isReward
                    ? "bg-[#FF5FA2]"
                    : "bg-[#2B4DFF]"
                  : "bg-[#FFFCF2]",
              )}
            >
              {isReward ? (
                <Gift className={cn("size-5", filled ? "text-[#FFFCF2]" : "text-[#111]/30")} />
              ) : (
                <Coffee className={cn("size-5", filled ? "text-[#FFFCF2]" : "text-[#111]/20")} />
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex items-center gap-3">
        <button
          onClick={() => setStamps((s) => Math.min(TOTAL, s + 1))}
          disabled={done}
          className="flex-1 border-[3px] border-[#111] bg-[#2B4DFF] py-3 font-bold text-[#FFFCF2] shadow-[3px_3px_0_0_#111] transition-transform hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_0_#111] disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
        >
          {done ? "무료 음료 받기 🎉" : "도장 찍기"}
        </button>
        <button
          onClick={() => setStamps(0)}
          className="border-[3px] border-[#111] bg-[#FFFCF2] px-4 py-3 font-bold text-[#111] shadow-[3px_3px_0_0_#111] transition-transform hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_0_#111]"
        >
          리셋
        </button>
      </div>
      {done && (
        <p className="mt-3 text-center text-sm font-bold text-[#2B4DFF]">
          축하해요! 다음 방문 때 아무 음료나 무료예요.
        </p>
      )}
    </div>
  );
}
