"use client";

import { useEffect, useState } from "react";
import { Check, CalendarDays } from "lucide-react";
import { cn } from "@/lib/utils";

const ITEMS = ["척추(목·허리)", "관절(무릎·어깨)", "스포츠손상", "골절·외상", "도수·재활", "비수술 클리닉"];
const SLOTS = [
  { t: "09:30", off: false },
  { t: "10:30", off: false },
  { t: "11:30", off: true },
  { t: "14:30", off: false },
  { t: "15:30", off: false },
  { t: "16:30", off: false },
  { t: "17:30", off: true },
];
const WEEK = ["일", "월", "화", "수", "목", "금", "토"];

type Day = { key: string; dow: string; today: boolean };

export function Booking() {
  const [days, setDays] = useState<Day[]>([]);
  const [item, setItem] = useState(ITEMS[0]);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [done, setDone] = useState(false);

  // 실제 날짜 기준 다음 6영업일(일요일 제외) — 하이드레이션 안전하게 마운트 후 계산
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      const out: Day[] = [];
      const cur = new Date();
      cur.setHours(0, 0, 0, 0);
      for (let i = 0; out.length < 6 && i < 14; i++) {
        const dt = new Date(cur);
        dt.setDate(cur.getDate() + i);
        if (dt.getDay() !== 0) {
          out.push({ key: `${dt.getMonth() + 1}/${dt.getDate()}`, dow: WEEK[dt.getDay()], today: i === 0 });
        }
      }
      setDays(out);
      setDate(out[0]?.key ?? "");
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  const ready = item && date && time;

  if (done) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-[#E3ECF6] bg-white p-10 text-center shadow-[0_20px_50px_-30px_rgba(18,59,122,0.35)]">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-[#1E63D6] text-white">
          <Check className="size-8" />
        </span>
        <h3 className="mt-5 text-2xl font-black">예약 신청 완료</h3>
        <p className="mt-3 text-[#5B6B84]">
          <b className="text-[#16233B]">
            {date}({days.find((d) => d.key === date)?.dow}) {time}
          </b>{" "}
          · {item}
          <br />
          접수 확인 후 문자로 안내드립니다.
        </p>
        <p className="mt-4 text-xs text-[#8A97AC]">* 데모 화면 — 실제 예약은 접수되지 않습니다.</p>
        <button
          onClick={() => {
            setDone(false);
            setTime("");
          }}
          className="mt-6 rounded-lg border border-[#D6E2F1] px-6 py-2.5 text-sm font-bold text-[#1E63D6] transition-colors hover:bg-[#F4F8FD]"
        >
          다시 예약
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl rounded-2xl border border-[#E3ECF6] bg-white p-6 shadow-[0_20px_50px_-30px_rgba(18,59,122,0.35)] md:p-8">
      {/* 진료 항목 */}
      <Field n="1" label="진료 항목">
        <div className="flex flex-wrap gap-2">
          {ITEMS.map((it) => (
            <Chip key={it} on={item === it} onClick={() => setItem(it)}>
              {it}
            </Chip>
          ))}
        </div>
      </Field>

      {/* 날짜 */}
      <Field n="2" label="희망 날짜">
        <div className="flex flex-wrap gap-2">
          {days.map((d) => (
            <button
              key={d.key}
              onClick={() => setDate(d.key)}
              className={cn(
                "flex min-w-[68px] flex-col items-center rounded-xl border px-3 py-2 transition-colors",
                date === d.key
                  ? "border-[#1E63D6] bg-[#1E63D6] text-white"
                  : "border-[#E3ECF6] bg-white text-[#41506A] hover:border-[#B9CEEA]",
              )}
            >
              <span className="text-sm font-bold">{d.key}</span>
              <span className={cn("text-xs", date === d.key ? "text-white/80" : "text-[#8A97AC]")}>
                {d.today ? "오늘" : d.dow}
              </span>
            </button>
          ))}
        </div>
      </Field>

      {/* 시간 */}
      <Field n="3" label="희망 시간">
        <div className="flex flex-wrap gap-2">
          {SLOTS.map((s) => (
            <button
              key={s.t}
              disabled={s.off}
              onClick={() => setTime(s.t)}
              className={cn(
                "rounded-lg border px-4 py-2 text-sm font-medium transition-colors",
                s.off
                  ? "cursor-not-allowed border-[#EEF3F9] bg-[#F7FAFD] text-[#C2CBD9] line-through"
                  : time === s.t
                    ? "border-[#1E63D6] bg-[#1E63D6] text-white"
                    : "border-[#E3ECF6] bg-white text-[#41506A] hover:border-[#B9CEEA]",
              )}
            >
              {s.t}
            </button>
          ))}
        </div>
      </Field>

      {/* 정보 */}
      <Field n="4" label="예약자 정보">
        <div className="grid gap-3 sm:grid-cols-2">
          <Input placeholder="이름" />
          <Input placeholder="연락처 010-0000-0000" />
        </div>
      </Field>

      <button
        onClick={() => ready && setDone(true)}
        disabled={!ready}
        className={cn(
          "mt-6 flex w-full items-center justify-center gap-2 rounded-xl py-4 text-base font-bold transition-colors",
          ready ? "bg-[#1E63D6] text-white hover:bg-[#1751B8]" : "cursor-not-allowed bg-[#E3ECF6] text-[#8A97AC]",
        )}
      >
        <CalendarDays className="size-5" />
        {ready ? `${date} ${time} 예약 신청` : "항목·날짜·시간을 선택하세요"}
      </button>
    </div>
  );
}

function Field({ n, label, children }: { n: string; label: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-[#EEF3F9] py-5 first:border-t-0 first:pt-0">
      <p className="mb-3 flex items-center gap-2 font-bold">
        <span className="grid size-5 place-items-center rounded-full bg-[#E9F1FC] text-xs text-[#1E63D6]">
          {n}
        </span>
        {label}
      </p>
      {children}
    </div>
  );
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-lg border px-4 py-2 text-sm font-medium transition-colors",
        on
          ? "border-[#1E63D6] bg-[#1E63D6] text-white"
          : "border-[#E3ECF6] bg-white text-[#41506A] hover:border-[#B9CEEA]",
      )}
    >
      {children}
    </button>
  );
}

function Input({ placeholder }: { placeholder: string }) {
  return (
    <input
      type="text"
      placeholder={placeholder}
      className="rounded-lg border border-[#E3ECF6] bg-white px-4 py-3 text-sm outline-none transition-colors placeholder:text-[#A9B4C6] focus:border-[#1E63D6]"
    />
  );
}
