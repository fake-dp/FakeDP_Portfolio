"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, RotateCcw, ArrowRight } from "lucide-react";
import { TEST_QUESTIONS, recommendLevel } from "./data";

export function LevelTest() {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const pick = (s: number) => {
    const nextScore = score + s;
    setScore(nextScore);
    if (step < TEST_QUESTIONS.length - 1) setStep(step + 1);
    else setDone(true);
  };

  const reset = () => {
    setStep(0);
    setScore(0);
    setDone(false);
  };

  const progress = done ? 100 : (step / TEST_QUESTIONS.length) * 100;

  return (
    <div className="mx-auto max-w-2xl rounded-3xl bg-white p-8 ring-1 ring-[#ECE6DA] md:p-10">
      {/* progress */}
      <div className="mb-7 h-1.5 w-full overflow-hidden rounded-full bg-[#F0EAE0]">
        <motion.div
          className="h-full rounded-full bg-[#EE6A4D]"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.35 }}
        />
      </div>

      <AnimatePresence mode="wait">
        {!done ? (
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.22 }}
          >
            <p className="text-sm font-medium text-[#EE6A4D]">
              Q{step + 1} / {TEST_QUESTIONS.length}
            </p>
            <h3 className="mt-2 text-xl font-bold text-[#22283B] md:text-2xl">
              {TEST_QUESTIONS[step].q}
            </h3>
            <div className="mt-6 flex flex-col gap-2.5">
              {TEST_QUESTIONS[step].options.map((o) => (
                <button
                  key={o.label}
                  onClick={() => pick(o.score)}
                  className="group flex items-center justify-between rounded-2xl border border-[#ECE6DA] px-5 py-4 text-left text-[#3A3F52] transition-colors hover:border-[#EE6A4D] hover:bg-[#FDF3EE]"
                >
                  {o.label}
                  <ArrowRight className="size-4 text-[#C9C2B4] transition-colors group-hover:text-[#EE6A4D]" />
                </button>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="text-center"
          >
            <div className="mx-auto grid size-14 place-items-center rounded-full bg-[#FCE9E2] text-[#EE6A4D]">
              <Sparkles className="size-7" />
            </div>
            <p className="mt-5 text-sm text-[#8A8FA0]">추천 시작 레벨</p>
            {(() => {
              const lv = recommendLevel(score);
              return (
                <>
                  <h3 className="mt-1 text-3xl font-bold text-[#22283B]">{lv.name}</h3>
                  <p className="mt-3 text-[#4A4F63]">{lv.tag}</p>
                  <p className="mx-auto mt-2 max-w-sm text-sm text-[#8A8FA0]">{lv.goal}</p>
                </>
              );
            })()}
            <div className="mt-7 flex flex-col justify-center gap-2.5 sm:flex-row">
              <a
                href="#apply"
                className="rounded-full bg-[#EE6A4D] px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-[#f27e63]"
              >
                이 레벨로 상담 신청
              </a>
              <button
                onClick={reset}
                className="inline-flex items-center justify-center gap-1.5 rounded-full px-6 py-3 text-sm text-[#6B7086] ring-1 ring-[#ECE6DA] transition-colors hover:text-[#22283B]"
              >
                <RotateCcw className="size-4" /> 다시 하기
              </button>
            </div>
            <p className="mt-4 text-xs text-[#B2B0A6]">* 데모용 간이 진단입니다.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
