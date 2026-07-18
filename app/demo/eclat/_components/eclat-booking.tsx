"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const INTERESTS = ["색소·잡티", "리프팅", "보톡스·필러", "스킨부스터", "여드름·모공", "안티에이징"];
const SLOTS = ["11:00", "12:00", "14:00", "15:00", "16:00", "17:00", "18:00"];
const WEEK = ["일", "월", "화", "수", "목", "금", "토"];
type Day = { key: string; dow: string; today: boolean };

export function EclatBooking() {
  const [days, setDays] = useState<Day[]>([]);
  const [interest, setInterest] = useState(INTERESTS[0]);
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

  const ready = interest && date && time;

  if (done) {
    return (
      <div className="mx-auto max-w-xl border border-[#3E3527] bg-[#1E1913] p-10 text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-[#C8A96B] text-[#16120E]">
          <Check className="size-8" />
        </span>
        <h3 className="mt-5 font-[family-name:var(--font-eclat-serif)] text-2xl text-[#F2EBE0]">
          상담 예약이 접수되었습니다
        </h3>
        <p className="mt-3 text-[#C3B8A6]">
          <b className="text-[#F2EBE0]">
            {date}({days.find((d) => d.key === date)?.dow}) {time}
          </b>{" "}
          · {interest}
          <br />
          담당 코디네이터가 확인 후 연락드립니다.
        </p>
        <p className="mt-4 text-xs text-[#7C7365]">* 데모 화면 — 실제 예약은 접수되지 않습니다.</p>
        <button
          onClick={() => {
            setDone(false);
            setTime("");
          }}
          className="mt-6 border border-[#5A4C36] px-6 py-2.5 text-sm tracking-wide text-[#C8A96B] transition-colors hover:border-[#C8A96B]"
        >
          다시 예약
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl border border-[#322A20] bg-[#1E1913] p-6 md:p-9">
      <Field n="01" label="관심 시술">
        <div className="flex flex-wrap gap-2">
          {INTERESTS.map((it) => (
            <Chip key={it} on={interest === it} onClick={() => setInterest(it)}>
              {it}
            </Chip>
          ))}
        </div>
      </Field>

      <Field n="02" label="희망 날짜">
        <div className="flex flex-wrap gap-2">
          {days.map((d) => (
            <button
              key={d.key}
              onClick={() => setDate(d.key)}
              className={cn(
                "flex min-w-[68px] flex-col items-center border px-3 py-2 transition-colors",
                date === d.key
                  ? "border-[#C8A96B] bg-[#C8A96B]/10 text-[#F2EBE0]"
                  : "border-[#322A20] text-[#C3B8A6] hover:border-[#5A4C36]",
              )}
            >
              <span className="text-sm">{d.key}</span>
              <span className="text-xs text-[#8F8574]">{d.today ? "오늘" : d.dow}</span>
            </button>
          ))}
        </div>
      </Field>

      <Field n="03" label="희망 시간">
        <div className="flex flex-wrap gap-2">
          {SLOTS.map((t) => (
            <Chip key={t} on={time === t} onClick={() => setTime(t)}>
              {t}
            </Chip>
          ))}
        </div>
      </Field>

      <Field n="04" label="예약자 정보">
        <div className="grid gap-3 sm:grid-cols-2">
          <Input placeholder="이름" />
          <Input placeholder="연락처 010-0000-0000" />
        </div>
      </Field>

      <button
        onClick={() => ready && setDone(true)}
        disabled={!ready}
        className={cn(
          "mt-7 w-full py-4 text-sm tracking-[0.15em] transition-colors",
          ready
            ? "bg-[#C8A96B] text-[#16120E] hover:bg-[#d8bd82]"
            : "cursor-not-allowed border border-[#322A20] text-[#7C7365]",
        )}
      >
        {ready ? `${date} ${time} 상담 예약하기` : "시술·날짜·시간을 선택하세요"}
      </button>
    </div>
  );
}

function Field({ n, label, children }: { n: string; label: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-[#2A231B] py-5 first:border-t-0 first:pt-0">
      <p className="mb-3 flex items-center gap-2 tracking-wide text-[#F2EBE0]">
        <span className="font-[family-name:var(--font-eclat-serif)] text-[#C8A96B]">{n}</span>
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
        "border px-4 py-2 text-sm transition-colors",
        on
          ? "border-[#C8A96B] bg-[#C8A96B]/10 text-[#F2EBE0]"
          : "border-[#322A20] text-[#C3B8A6] hover:border-[#5A4C36]",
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
      className="border border-[#322A20] bg-[#16120E] px-4 py-3 text-sm text-[#F2EBE0] outline-none transition-colors placeholder:text-[#7C7365] focus:border-[#C8A96B]"
    />
  );
}
