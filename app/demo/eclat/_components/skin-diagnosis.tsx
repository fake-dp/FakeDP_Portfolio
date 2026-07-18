"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RotateCcw, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = [
  { key: "type", q: "평소 피부 타입은?", options: ["건성", "지성", "복합성", "민감성"] },
  {
    key: "concern",
    q: "가장 신경 쓰이는 고민은?",
    options: ["색소·잡티", "탄력·처짐", "모공·여드름", "주름", "칙칙함·건조"],
  },
  { key: "age", q: "연령대를 알려주세요", options: ["20대", "30대", "40대", "50대 이상"] },
];

const PROGRAM: Record<string, { name: string; desc: string }> = {
  "색소·잡티": { name: "레이저 토닝 프로그램", desc: "멜라닌을 단계적으로 분해해 균일하고 맑은 톤으로." },
  "탄력·처짐": { name: "울쎄라·써마지 리프팅", desc: "진피·SMAS층까지 열을 전달해 탄력을 끌어올립니다." },
  "모공·여드름": { name: "모공·트러블 케어", desc: "피지·염증을 진정하고 모공을 촘촘하게 정돈합니다." },
  주름: { name: "보톡스·필러 안티에이징", desc: "표정 주름은 완화, 볼륨은 자연스럽게 채웁니다." },
  "칙칙함·건조": { name: "스킨부스터 글로우", desc: "속부터 수분·재생 성분을 채워 빛나는 피부로." },
};

const AGE_BONUS: Record<string, number> = { "20대": -3, "30대": 0, "40대": 3, "50대 이상": 6 };

export function SkinDiagnosis() {
  const [step, setStep] = useState(0);
  const [ans, setAns] = useState<Record<string, string>>({});

  const pick = (key: string, v: string) => {
    setAns((a) => ({ ...a, [key]: v }));
    setTimeout(() => setStep((s) => s + 1), 180);
  };
  const reset = () => {
    setAns({});
    setStep(0);
  };

  const done = step >= STEPS.length;
  const program = PROGRAM[ans.concern] ?? PROGRAM["칙칙함·건조"];
  const ageNum = parseInt(ans.age ?? "30", 10) || 30;
  const skinAge = ageNum + (AGE_BONUS[ans.age ?? "30대"] ?? 0);

  return (
    <div className="mx-auto max-w-2xl border border-[#322A20] bg-[#1E1913] p-8 md:p-10">
      {/* 진행 표시 */}
      <div className="mb-8 flex items-center justify-center gap-2">
        {STEPS.map((_, i) => (
          <span
            key={i}
            className={cn(
              "h-1 w-10 rounded-full transition-colors",
              i < step || done ? "bg-[#C8A96B]" : "bg-[#3E3527]",
            )}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {!done ? (
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="text-center"
          >
            <p className="text-sm tracking-[0.2em] text-[#C8A96B]">
              STEP {step + 1} / {STEPS.length}
            </p>
            <h3 className="mt-3 font-[family-name:var(--font-eclat-serif)] text-2xl text-[#F2EBE0] md:text-3xl">
              {STEPS[step].q}
            </h3>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {STEPS[step].options.map((o) => (
                <button
                  key={o}
                  onClick={() => pick(STEPS[step].key, o)}
                  className={cn(
                    "border px-5 py-4 text-sm transition-colors",
                    ans[STEPS[step].key] === o
                      ? "border-[#C8A96B] bg-[#C8A96B]/10 text-[#F2EBE0]"
                      : "border-[#322A20] text-[#C3B8A6] hover:border-[#5A4C36] hover:text-[#F2EBE0]",
                  )}
                >
                  {o}
                </button>
              ))}
            </div>
            {step > 0 && (
              <button
                onClick={() => setStep((s) => s - 1)}
                className="mt-6 text-sm text-[#8F8574] hover:text-[#C8A96B]"
              >
                이전
              </button>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <p className="text-sm tracking-[0.2em] text-[#C8A96B]">YOUR RESULT</p>
            <div className="mt-5 flex items-baseline justify-center gap-2">
              <span className="text-[#A99E8D]">예상 피부 나이</span>
              <span className="font-[family-name:var(--font-eclat-serif)] text-5xl text-[#C8A96B]">
                {skinAge}
              </span>
              <span className="text-[#A99E8D]">세</span>
            </div>
            <p className="mt-3 text-sm text-[#8F8574]">
              {ans.type} · {ans.concern} · {ans.age}
            </p>

            <div className="mt-8 border border-[#3E3527] bg-[#16120E] p-6 text-left">
              <p className="text-sm tracking-[0.15em] text-[#C8A96B]">추천 프로그램</p>
              <h4 className="mt-2 font-[family-name:var(--font-eclat-serif)] text-2xl text-[#F2EBE0]">
                {program.name}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#C3B8A6]">{program.desc}</p>
            </div>

            <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="#booking"
                className="inline-flex items-center gap-2 bg-[#C8A96B] px-7 py-3 text-sm tracking-[0.1em] text-[#16120E] transition-colors hover:bg-[#d8bd82]"
              >
                이 프로그램으로 상담 예약 <ArrowRight className="size-4" />
              </a>
              <button
                onClick={reset}
                className="inline-flex items-center gap-1.5 text-sm text-[#8F8574] hover:text-[#C8A96B]"
              >
                <RotateCcw className="size-4" /> 다시 진단
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
