"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const DAYS = ["월", "화", "수", "목", "금", "토", "일"];

type Cls = { time: string; name: string; trainer: string; spots: number };

const SCHEDULE: Record<string, Cls[]> = {
  월: [
    { time: "06:00", name: "모닝 HIIT", trainer: "김도현", spots: 4 },
    { time: "12:00", name: "파워 리프팅", trainer: "박세훈", spots: 2 },
    { time: "19:00", name: "크로스핏 WOD", trainer: "이재민", spots: 6 },
    { time: "20:30", name: "코어 & 모빌리티", trainer: "정유나", spots: 8 },
  ],
  화: [
    { time: "07:00", name: "펑셔널 트레이닝", trainer: "박세훈", spots: 5 },
    { time: "18:00", name: "복싱 컨디셔닝", trainer: "이재민", spots: 3 },
    { time: "20:00", name: "스트렝스 101", trainer: "김도현", spots: 6 },
  ],
  수: [
    { time: "06:00", name: "모닝 HIIT", trainer: "김도현", spots: 4 },
    { time: "12:00", name: "케틀벨 플로우", trainer: "정유나", spots: 7 },
    { time: "19:00", name: "크로스핏 WOD", trainer: "이재민", spots: 2 },
  ],
  목: [
    { time: "07:00", name: "펑셔널 트레이닝", trainer: "박세훈", spots: 5 },
    { time: "18:30", name: "런&로우", trainer: "김도현", spots: 8 },
    { time: "20:00", name: "파워 리프팅", trainer: "박세훈", spots: 1 },
  ],
  금: [
    { time: "06:00", name: "모닝 HIIT", trainer: "김도현", spots: 4 },
    { time: "19:00", name: "금요 크로스핏", trainer: "이재민", spots: 6 },
    { time: "20:30", name: "리커버리 요가", trainer: "정유나", spots: 10 },
  ],
  토: [
    { time: "09:00", name: "위켄드 부트캠프", trainer: "이재민", spots: 12 },
    { time: "11:00", name: "패밀리 펑셔널", trainer: "정유나", spots: 8 },
  ],
  일: [{ time: "10:00", name: "선데이 컨디셔닝", trainer: "김도현", spots: 10 }],
};

export function Timetable() {
  const [day, setDay] = useState("월");
  const [booked, setBooked] = useState<Set<string>>(new Set());

  const key = (c: Cls) => `${day}-${c.time}`;
  const toggle = (c: Cls) =>
    setBooked((prev) => {
      const next = new Set(prev);
      const k = key(c);
      if (next.has(k)) next.delete(k);
      else next.add(k);
      return next;
    });

  return (
    <div className="flex flex-col gap-6">
      {/* 요일 탭 */}
      <div className="flex flex-wrap gap-2">
        {DAYS.map((d) => (
          <button
            key={d}
            onClick={() => setDay(d)}
            className={cn(
              "flex size-11 items-center justify-center rounded-full text-sm font-bold transition-colors",
              d === day
                ? "bg-[#C7F73E] text-[#0B0B0D]"
                : "border border-white/15 text-white/70 hover:border-white/40 hover:text-white",
            )}
          >
            {d}
          </button>
        ))}
      </div>

      {/* 클래스 리스트 */}
      <div className="flex flex-col divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#141417]">
        {SCHEDULE[day].map((c) => {
          const isBooked = booked.has(key(c));
          return (
            <div key={c.time} className="flex items-center gap-4 p-4 md:p-5">
              <span className="w-16 shrink-0 font-[family-name:var(--font-fitness)] text-xl text-[#C7F73E] tabular-nums">
                {c.time}
              </span>
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="truncate font-bold text-white">{c.name}</span>
                <span className="text-sm text-white/50">
                  {c.trainer} · {c.spots}자리 남음
                </span>
              </div>
              <button
                onClick={() => toggle(c)}
                className={cn(
                  "flex shrink-0 items-center gap-1 rounded-full px-4 py-2 text-sm font-bold transition-colors",
                  isBooked
                    ? "bg-[#C7F73E] text-[#0B0B0D]"
                    : "border border-white/20 text-white hover:border-[#C7F73E] hover:text-[#C7F73E]",
                )}
              >
                {isBooked ? (
                  <>
                    <Check className="size-4" /> 예약됨
                  </>
                ) : (
                  "예약"
                )}
              </button>
            </div>
          );
        })}
      </div>
      <p className="text-sm text-white/40">
        * 데모용 시간표입니다. 예약 버튼을 눌러보세요.
      </p>
    </div>
  );
}
