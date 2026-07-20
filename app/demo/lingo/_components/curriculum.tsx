"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { LEVELS } from "./data";

export function Curriculum() {
  const [active, setActive] = useState(0);
  const lv = LEVELS[active];

  return (
    <div>
      {/* level tabs */}
      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {LEVELS.map((l, i) => {
          const on = i === active;
          return (
            <button
              key={l.key}
              onClick={() => setActive(i)}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                on
                  ? "bg-[#EE6A4D] text-white"
                  : "bg-white text-[#4A4F63] ring-1 ring-[#ECE6DA] hover:ring-[#DFC7BC]"
              }`}
            >
              {l.name}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={lv.key}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className="mx-auto max-w-3xl rounded-3xl bg-white p-8 ring-1 ring-[#ECE6DA] md:p-10"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-[#FCE9E2] px-3 py-1 text-sm font-semibold text-[#EE6A4D]">
              {lv.name}
            </span>
            <span className="text-sm text-[#8A8FA0]">{lv.weeks}</span>
          </div>
          <h3 className="mt-4 text-2xl font-bold text-[#22283B] md:text-3xl">{lv.tag}</h3>
          <p className="mt-3 flex items-start gap-2 text-[#4A4F63]">
            <ArrowRight className="mt-1 size-4 shrink-0 text-[#EE6A4D]" />
            <span>{lv.goal}</span>
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {lv.items.map((it) => (
              <li key={it} className="flex items-center gap-2.5 rounded-xl bg-[#FBF4EC] px-4 py-3 text-sm text-[#3A3F52]">
                <Check className="size-4 shrink-0 text-[#EE6A4D]" />
                {it}
              </li>
            ))}
          </ul>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
