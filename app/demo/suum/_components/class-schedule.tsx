"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

const DAYS = ["월", "화", "수", "목", "금", "토"];

type Cls = { time: string; name: string; teacher: string; level: string };

const SCHEDULE: Record<string, Cls[]> = {
  월: [
    { time: "07:00", name: "모닝 하타", teacher: "김수아", level: "입문" },
    { time: "12:10", name: "런치 플로우", teacher: "이서연", level: "전체" },
    { time: "19:30", name: "인 요가", teacher: "박지호", level: "전체" },
  ],
  화: [
    { time: "10:00", name: "필라테스 매트", teacher: "정하늘", level: "입문" },
    { time: "19:00", name: "빈야사 플로우", teacher: "김수아", level: "중급" },
    { time: "20:30", name: "달빛 스트레칭", teacher: "이서연", level: "전체" },
  ],
  수: [
    { time: "07:00", name: "모닝 하타", teacher: "박지호", level: "입문" },
    { time: "12:10", name: "코어 필라테스", teacher: "정하늘", level: "중급" },
    { time: "19:30", name: "인 요가", teacher: "김수아", level: "전체" },
  ],
  목: [
    { time: "10:00", name: "빈야사 플로우", teacher: "이서연", level: "중급" },
    { time: "19:00", name: "밸런스 플로우", teacher: "박지호", level: "전체" },
  ],
  금: [
    { time: "07:00", name: "모닝 하타", teacher: "김수아", level: "입문" },
    { time: "19:30", name: "릴렉스 인 요가", teacher: "정하늘", level: "전체" },
    { time: "21:00", name: "나이트 명상", teacher: "이서연", level: "전체" },
  ],
  토: [
    { time: "09:00", name: "주말 플로우", teacher: "박지호", level: "전체" },
    { time: "11:00", name: "필라테스 매트", teacher: "정하늘", level: "입문" },
  ],
};

export function ClassSchedule() {
  const [day, setDay] = useState("월");
  const list = SCHEDULE[day] ?? [];

  return (
    <div>
      {/* 요일 탭 */}
      <div className="mb-10 flex justify-center gap-2 sm:gap-4">
        {DAYS.map((d) => {
          const on = day === d;
          return (
            <button
              key={d}
              onClick={() => setDay(d)}
              className={cn(
                "grid size-11 place-items-center rounded-full font-[family-name:var(--font-suum-serif)] text-lg transition-colors",
                on ? "bg-[#78826A] text-[#F2EFE9]" : "text-[#8A857A] hover:bg-[#E6E4DA]",
              )}
            >
              {d}
            </button>
          );
        })}
      </div>

      {/* 클래스 리스트 */}
      <AnimatePresence mode="wait">
        <motion.ul
          key={day}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl"
        >
          {list.map((c, i) => (
            <li
              key={i}
              className="group flex items-center gap-6 border-b border-[#DCD7CB] py-5 first:border-t"
            >
              <span className="w-16 font-[family-name:var(--font-suum-serif)] text-xl text-[#78826A]">
                {c.time}
              </span>
              <div className="flex-1">
                <p className="font-[family-name:var(--font-suum-serif)] text-lg text-[#33302A]">
                  {c.name}
                </p>
                <p className="text-sm text-[#8A857A]">
                  {c.teacher} · {c.level}
                </p>
              </div>
              <button className="rounded-full border border-[#C4BFB2] px-4 py-1.5 text-sm text-[#6B675E] transition-colors group-hover:border-[#78826A] group-hover:text-[#78826A]">
                예약
              </button>
            </li>
          ))}
        </motion.ul>
      </AnimatePresence>
    </div>
  );
}
