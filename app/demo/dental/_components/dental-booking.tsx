"use client";

import { useEffect, useState } from "react";
import { Check, CalendarDays } from "lucide-react";
import { cn } from "@/lib/utils";

const ITEMS = ["검진·스케일링", "충치 치료", "신경 치료", "임플란트", "사랑니", "교정 상담"];
const SLOTS = [
  { t: "10:00", off: false },
  { t: "11:00", off: false },
  { t: "12:00", off: true },
  { t: "14:00", off: false },
  { t: "15:00", off: false },
  { t: "16:00", off: false },
  { t: "18:30", off: false },
  { t: "20:00", off: true },
];
const WEEK = ["일", "월", "화", "수", "목", "금", "토"];
type Day = { key: string; dow: string; today: boolean };

export function DentalBooking() {
  const [days, setDays] = useState<Day[]>([]);
  const [item, setItem] = useState(ITEMS[0]);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [done, setDone] = useState(false);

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
      <div className="mx-auto max-w-xl rounded-3xl border border-[#E4EBE9] bg-white p-10 text-center shadow-[0_24px_50px_-32px_rgba(18,179,166,0.35)]">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-[#12B3A6] text-white">
          <Check className="size-8" />
        </span>
        <h3 className="mt-5 text-2xl font-extrabold">예약 신청 완료</h3>
        <p className="mt-3 text-[#5D6B69]">
          <b className="text-[#23302E]">
            {date}({days.find((d) => d.key === date)?.dow}) {time}
          </b>{" "}
          · {item}
          <br />
          확인 후 문자로 안내드릴게요.
        </p>
        <p className="mt-4 text-xs text-[#93A29F]">* 데모 화면 — 실제 예약은 접수되지 않습니다.</p>
        <button
          onClick={() => {
            setDone(false);
            setTime("");
          }}
          className="mt-6 rounded-full border border-[#D5E0DD] px-6 py-2.5 text-sm font-bold text-[#0E9488] transition-colors hover:bg-[#F1F7F5]"
        >
          다시 예약
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl rounded-3xl border border-[#E4EBE9] bg-white p-6 shadow-[0_24px_50px_-32px_rgba(18,179,166,0.35)] md:p-8">
      <Field n="1" label="진료 항목">
        <div className="flex flex-wrap gap-2">
          {ITEMS.map((it) => (
            <Chip key={it} on={item === it} onClick={() => setItem(it)}>
              {it}
            </Chip>
          ))}
        </div>
      </Field>

      <Field n="2" label="희망 날짜">
        <div className="flex flex-wrap gap-2">
          {days.map((d) => (
            <button
              key={d.key}
              onClick={() => setDate(d.key)}
              className={cn(
                "flex min-w-[68px] flex-col items-center rounded-2xl border px-3 py-2 transition-colors",
                date === d.key
                  ? "border-[#12B3A6] bg-[#12B3A6] text-white"
                  : "border-[#E4EBE9] text-[#4A5957] hover:border-[#9FD8D1]",
              )}
            >
              <span className="text-sm font-bold">{d.key}</span>
              <span className={cn("text-xs", date === d.key ? "text-white/80" : "text-[#93A29F]")}>
                {d.today ? "오늘" : d.dow}
              </span>
            </button>
          ))}
        </div>
      </Field>

      <Field n="3" label="희망 시간">
        <div className="flex flex-wrap gap-2">
          {SLOTS.map((s) => (
            <button
              key={s.t}
              disabled={s.off}
              onClick={() => setTime(s.t)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                s.off
                  ? "cursor-not-allowed border-[#EEF3F1] bg-[#F7FAF9] text-[#C2CDCA] line-through"
                  : time === s.t
                    ? "border-[#12B3A6] bg-[#12B3A6] text-white"
                    : "border-[#E4EBE9] text-[#4A5957] hover:border-[#9FD8D1]",
              )}
            >
              {s.t}
            </button>
          ))}
        </div>
      </Field>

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
          "mt-6 flex w-full items-center justify-center gap-2 rounded-full py-4 text-base font-bold transition-colors",
          ready ? "bg-[#12B3A6] text-white hover:bg-[#0E9488]" : "cursor-not-allowed bg-[#EAF0EE] text-[#93A29F]",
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
    <div className="border-t border-[#EEF3F1] py-5 first:border-t-0 first:pt-0">
      <p className="mb-3 flex items-center gap-2 font-bold">
        <span className="grid size-5 place-items-center rounded-full bg-[#E4F6F3] text-xs text-[#0E9488]">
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
        "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
        on ? "border-[#12B3A6] bg-[#12B3A6] text-white" : "border-[#E4EBE9] text-[#4A5957] hover:border-[#9FD8D1]",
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
      className="rounded-xl border border-[#E4EBE9] bg-white px-4 py-3 text-sm outline-none transition-colors placeholder:text-[#AAB8B5] focus:border-[#12B3A6]"
    />
  );
}
