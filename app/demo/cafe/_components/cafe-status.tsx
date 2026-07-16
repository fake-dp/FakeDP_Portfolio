"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

// 영업시간 08:00–22:00 (연중무휴). 현재 시각으로 영업 여부를 실시간 판단.
const OPEN_HOUR = 8;
const CLOSE_HOUR = 22;

export function CafeStatus({
  variant = "light",
  className,
}: {
  variant?: "light" | "dark";
  className?: string;
}) {
  // 하이드레이션 불일치 방지: 마운트 후에만 실제 시각 사용
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const update = () => setNow(new Date());
    const raf = requestAnimationFrame(update); // 첫 갱신은 다음 프레임에(하이드레이션 안전)
    const id = setInterval(update, 60_000);
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(id);
    };
  }, []);

  if (!now) return null;

  const h = now.getHours();
  const open = h >= OPEN_HOUR && h < CLOSE_HOUR;
  const label = open
    ? `지금 영업 중 · ${CLOSE_HOUR}:00 마감`
    : `영업 준비 중 · ${String(OPEN_HOUR).padStart(2, "0")}:00 오픈`;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs backdrop-blur-sm",
        variant === "light"
          ? "border-white/25 bg-black/15 text-[#F7F3EC]"
          : "border-[#8B5E3C]/30 bg-[#8B5E3C]/10 text-[#5C5347]",
        className,
      )}
    >
      <span className="relative flex size-2">
        {open && (
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-70" />
        )}
        <span
          className={cn(
            "relative inline-flex size-2 rounded-full",
            open ? "bg-emerald-400" : "bg-amber-400",
          )}
        />
      </span>
      <span className="font-medium">{label}</span>
    </span>
  );
}
