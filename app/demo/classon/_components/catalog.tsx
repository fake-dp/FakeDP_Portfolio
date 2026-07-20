"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CourseCard } from "./course-card";
import { CATEGORIES, COURSES, type Cat } from "./data";

export function Catalog() {
  const [cat, setCat] = useState<Cat | "all">("all");
  const shown = cat === "all" ? COURSES : COURSES.filter((c) => c.category === cat);

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        {CATEGORIES.map((c) => {
          const on = cat === c.key;
          return (
            <button
              key={c.key}
              onClick={() => setCat(c.key)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                on ? "bg-[#5B54E8] text-white" : "bg-white text-[#4A4A57] ring-1 ring-[#ECECF3] hover:ring-[#C9C6F5]"
              }`}
            >
              {c.label}
            </button>
          );
        })}
      </div>

      <motion.div layout className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((c) => (
            <CourseCard key={c.id} c={c} />
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
