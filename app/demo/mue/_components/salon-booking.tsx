"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronLeft, Clock, CalendarCheck } from "lucide-react";
import { DESIGNERS, SERVICES, dur, won, type Designer, type Service } from "./data";

const TIMES = ["10:00", "11:30", "13:00", "14:30", "16:00", "17:30", "19:00"];
const STEPS = ["디자이너", "시술", "날짜·시간", "확인"];

interface DayChip {
  key: string;
  wd: string;
  dd: string;
}

export function SalonBooking() {
  const [step, setStep] = useState(0);
  const [designer, setDesigner] = useState<Designer | null>(null);
  const [service, setService] = useState<Service | null>(null);
  const [day, setDay] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [days, setDays] = useState<DayChip[]>([]);
  const [done, setDone] = useState(false);

  // 오늘 기준 7일 — hydration mismatch 방지 위해 마운트 후 계산
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const WD = ["일", "월", "화", "수", "목", "금", "토"];
      const base = new Date();
      const arr: DayChip[] = [];
      for (let i = 0; i < 7; i++) {
        const d = new Date(base);
        d.setDate(base.getDate() + i);
        arr.push({
          key: `${d.getMonth() + 1}/${d.getDate()}`,
          wd: i === 0 ? "오늘" : WD[d.getDay()],
          dd: `${d.getDate()}`,
        });
      }
      setDays(arr);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const services = designer ? SERVICES.filter((s) => s.field === designer.field) : [];
  const soldOut = (di: number, ti: number) => (di + ti) % 4 === 1; // 데모용 고정 마감

  const reset = () => {
    setStep(0);
    setDesigner(null);
    setService(null);
    setDay(null);
    setTime(null);
    setDone(false);
  };

  if (done) {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-[#E4D9DC] bg-white p-10 text-center">
        <div className="mx-auto grid size-16 place-items-center rounded-full bg-[#7A5A6E] text-white">
          <CalendarCheck className="size-8" />
        </div>
        <h3 className="mt-6 font-[family-name:var(--font-mue-serif)] text-3xl text-[#2A2224]">
          예약이 접수되었어요
        </h3>
        <p className="mt-2 text-sm text-[#8A7C80]">
          확정 안내는 문자로 보내드립니다 · 데모 화면입니다
        </p>
        <dl className="mx-auto mt-7 space-y-2.5 rounded-xl bg-[#F6F0F1] p-6 text-left text-sm">
          <Line k="디자이너" v={`${designer?.name} · ${designer?.role}`} />
          <Line k="시술" v={`${service?.name}`} />
          <Line k="일시" v={`${day} ${time}`} />
          <Line k="예상 소요" v={service ? dur(service.duration) : "-"} />
          <Line k="예상 금액" v={service ? `${won(service.price)}~` : "-"} />
        </dl>
        <button
          onClick={reset}
          className="mt-7 text-sm text-[#7A5A6E] underline underline-offset-4"
        >
          다시 예약하기
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl rounded-2xl border border-[#E4D9DC] bg-white p-6 md:p-9">
      {/* progress */}
      <div className="mb-8 flex items-center justify-between">
        {STEPS.map((s, i) => (
          <div key={s} className="flex flex-1 items-center">
            <div className="flex items-center gap-2">
              <span
                className={`grid size-7 place-items-center rounded-full text-xs transition-colors ${
                  i < step
                    ? "bg-[#7A5A6E] text-white"
                    : i === step
                      ? "bg-[#2A2224] text-white"
                      : "bg-[#EFE7E9] text-[#B4A5AA]"
                }`}
              >
                {i < step ? <Check className="size-3.5" /> : i + 1}
              </span>
              <span
                className={`hidden text-sm sm:inline ${
                  i <= step ? "text-[#2A2224]" : "text-[#B4A5AA]"
                }`}
              >
                {s}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <span className={`mx-2 h-px flex-1 ${i < step ? "bg-[#7A5A6E]" : "bg-[#EFE7E9]"}`} />
            )}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -12 }}
          transition={{ duration: 0.22 }}
        >
          {/* step 0: designer */}
          {step === 0 && (
            <div>
              <p className="mb-4 text-sm text-[#8A7C80]">함께할 디자이너를 선택하세요.</p>
              <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                {DESIGNERS.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => {
                      setDesigner(d);
                      setService(null);
                      setStep(1);
                    }}
                    className="group overflow-hidden rounded-xl border border-[#EFE7E9] text-left transition-colors hover:border-[#7A5A6E]"
                  >
                    <div className="relative aspect-[3/4] w-full bg-[#EDE3E6]">
                      <Image src={d.photo} alt={d.name} fill sizes="180px" className="object-cover" />
                    </div>
                    <div className="p-3">
                      <p className="text-sm text-[#2A2224]">{d.name}</p>
                      <p className="mt-0.5 text-xs text-[#9A8B90]">{d.role}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* step 1: service */}
          {step === 1 && designer && (
            <div>
              <StepBack onClick={() => setStep(0)}>
                {designer.name} · {designer.specialty}
              </StepBack>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {services.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => {
                      setService(s);
                      setStep(2);
                    }}
                    className="flex items-center justify-between rounded-xl border border-[#EFE7E9] p-4 text-left transition-colors hover:border-[#7A5A6E]"
                  >
                    <span>
                      <span className="text-[#2A2224]">{s.name}</span>
                      <span className="mt-0.5 flex items-center gap-1 text-xs text-[#9A8B90]">
                        <Clock className="size-3" /> {dur(s.duration)}
                      </span>
                    </span>
                    <span className="text-sm text-[#7A5A6E]">{won(s.price)}~</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* step 2: date/time */}
          {step === 2 && service && (
            <div>
              <StepBack onClick={() => setStep(1)}>{service.name}</StepBack>
              <p className="mb-2 text-sm text-[#2A2224]">날짜</p>
              <div className="mb-6 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {days.map((d) => {
                  const on = day === d.key;
                  return (
                    <button
                      key={d.key}
                      onClick={() => {
                        setDay(d.key);
                        setTime(null);
                      }}
                      className={`flex shrink-0 flex-col items-center rounded-xl border px-4 py-3 transition-colors ${
                        on
                          ? "border-[#7A5A6E] bg-[#7A5A6E] text-white"
                          : "border-[#EFE7E9] text-[#2A2224] hover:border-[#C9B4BC]"
                      }`}
                    >
                      <span className={`text-xs ${on ? "text-white/80" : "text-[#9A8B90]"}`}>{d.wd}</span>
                      <span className="mt-1 text-lg">{d.dd}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence>
                {day && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}>
                    <p className="mb-2 text-sm text-[#2A2224]">시간</p>
                    <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                      {TIMES.map((t, ti) => {
                        const di = days.findIndex((x) => x.key === day);
                        const off = soldOut(di, ti);
                        const on = time === t;
                        return (
                          <button
                            key={t}
                            disabled={off}
                            onClick={() => setTime(t)}
                            className={`rounded-lg border py-2.5 text-sm transition-colors ${
                              off
                                ? "cursor-not-allowed border-[#F0EAEB] text-[#CDBFC3] line-through"
                                : on
                                  ? "border-[#7A5A6E] bg-[#7A5A6E] text-white"
                                  : "border-[#EFE7E9] text-[#2A2224] hover:border-[#C9B4BC]"
                            }`}
                          >
                            {t}
                          </button>
                        );
                      })}
                    </div>
                    <button
                      disabled={!time}
                      onClick={() => setStep(3)}
                      className="mt-6 w-full rounded-xl bg-[#2A2224] py-3.5 text-sm tracking-wide text-white transition-colors hover:bg-[#3D3134] disabled:opacity-40"
                    >
                      다음
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* step 3: confirm */}
          {step === 3 && designer && service && (
            <div>
              <StepBack onClick={() => setStep(2)}>예약 확인</StepBack>
              <div className="flex items-center gap-4 rounded-xl bg-[#F6F0F1] p-5">
                <div className="relative size-16 shrink-0 overflow-hidden rounded-full bg-[#EDE3E6]">
                  <Image src={designer.photo} alt={designer.name} fill sizes="64px" className="object-cover" />
                </div>
                <div>
                  <p className="text-[#2A2224]">{designer.name} · {designer.role}</p>
                  <p className="text-xs text-[#9A8B90]">{designer.years} · {designer.specialty}</p>
                </div>
              </div>
              <dl className="mt-4 space-y-2.5 rounded-xl border border-[#EFE7E9] p-5 text-sm">
                <Line k="시술" v={service.name} />
                <Line k="일시" v={`${day} ${time}`} />
                <Line k="예상 소요" v={dur(service.duration)} />
                <Line k="예상 금액" v={`${won(service.price)}~`} />
              </dl>
              <button
                onClick={() => setDone(true)}
                className="mt-6 w-full rounded-xl bg-[#7A5A6E] py-3.5 text-sm tracking-wide text-white transition-colors hover:bg-[#8B6980]"
              >
                예약 확정하기
              </button>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function StepBack({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className="mb-4 flex items-center gap-1 text-sm text-[#8A7C80] transition-colors hover:text-[#2A2224]"
    >
      <ChevronLeft className="size-4" />
      {children}
    </button>
  );
}

function Line({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between">
      <dt className="text-[#9A8B90]">{k}</dt>
      <dd className="text-[#2A2224]">{v}</dd>
    </div>
  );
}
