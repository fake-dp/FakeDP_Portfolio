"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { LEVELS } from "./data";

const TIMES = ["평일 오전", "평일 저녁", "주말"];

export function LingoApply() {
  const [course, setCourse] = useState(LEVELS[0].name);
  const [time, setTime] = useState(TIMES[0]);
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <div className="mx-auto max-w-xl rounded-3xl bg-white p-10 text-center ring-1 ring-[#ECE6DA]">
        <div className="mx-auto grid size-14 place-items-center rounded-full bg-[#EE6A4D] text-white">
          <Check className="size-7" />
        </div>
        <h3 className="mt-5 text-2xl font-bold text-[#22283B]">신청이 접수되었어요</h3>
        <p className="mt-2 text-sm text-[#6B7086]">
          담당 코치가 곧 연락드려 무료 레벨 상담을 잡아드릴게요.
          <br />
          <span className="text-xs text-[#B2B0A6]">* 데모 화면입니다.</span>
        </p>
        <button
          onClick={() => setDone(false)}
          className="mt-6 text-sm text-[#EE6A4D] underline underline-offset-4"
        >
          다시 신청하기
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
      className="mx-auto max-w-xl rounded-3xl bg-white p-8 ring-1 ring-[#ECE6DA] md:p-10"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="이름">
          <input required placeholder="홍길동" className={inputCls} />
        </Field>
        <Field label="연락처">
          <input required placeholder="010-0000-0000" className={inputCls} />
        </Field>
      </div>

      <div className="mt-5">
        <p className="mb-2 text-sm font-medium text-[#4A4F63]">관심 과정</p>
        <div className="flex flex-wrap gap-2">
          {LEVELS.map((l) => (
            <Chip key={l.key} on={course === l.name} onClick={() => setCourse(l.name)}>
              {l.name}
            </Chip>
          ))}
        </div>
      </div>

      <div className="mt-5">
        <p className="mb-2 text-sm font-medium text-[#4A4F63]">희망 시간대</p>
        <div className="flex flex-wrap gap-2">
          {TIMES.map((t) => (
            <Chip key={t} on={time === t} onClick={() => setTime(t)}>
              {t}
            </Chip>
          ))}
        </div>
      </div>

      <button
        type="submit"
        className="mt-7 w-full rounded-full bg-[#EE6A4D] py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#f27e63]"
      >
        무료 상담 신청하기
      </button>
      <p className="mt-3 text-center text-xs text-[#B2B0A6]">
        {course} · {time} 기준으로 상담해 드려요
      </p>
    </form>
  );
}

const inputCls =
  "w-full rounded-xl border border-[#ECE6DA] bg-[#FCFAF5] px-4 py-3 text-sm text-[#22283B] outline-none placeholder:text-[#B7B3A6] focus:border-[#EE6A4D]";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-[#4A4F63]">{label}</span>
      {children}
    </label>
  );
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-4 py-2 text-sm transition-colors ${
        on ? "bg-[#22283B] text-white" : "bg-[#F3EEE4] text-[#4A4F63] hover:bg-[#EAE2D2]"
      }`}
    >
      {children}
    </button>
  );
}
