"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, SlidersHorizontal } from "lucide-react";
import { CourseCard } from "./course-card";
import { CATEGORIES, searchCourses, type Cat } from "./data";

type Sort = "popular" | "rating" | "priceLow" | "priceHigh";
const SORTS: { key: Sort; label: string }[] = [
  { key: "popular", label: "인기순" },
  { key: "rating", label: "평점순" },
  { key: "priceLow", label: "낮은 가격순" },
  { key: "priceHigh", label: "높은 가격순" },
];

export function CourseSearch({ initialQuery = "" }: { initialQuery?: string }) {
  const [q, setQ] = useState(initialQuery);
  const [cat, setCat] = useState<Cat | "all">("all");
  const [sort, setSort] = useState<Sort>("popular");

  const results = useMemo(() => {
    const arr = searchCourses(q, cat);
    const s = [...arr];
    if (sort === "popular") s.sort((a, b) => b.students - a.students);
    else if (sort === "rating") s.sort((a, b) => b.rating - a.rating);
    else if (sort === "priceLow") s.sort((a, b) => a.price - b.price);
    else if (sort === "priceHigh") s.sort((a, b) => b.price - a.price);
    return s;
  }, [q, cat, sort]);

  return (
    <div>
      {/* search bar */}
      <div className="flex items-center gap-2 rounded-2xl bg-white px-5 py-4 ring-1 ring-[#ECECF3]">
        <Search className="size-5 shrink-0 text-[#9A9AA8]" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="강의명·강사명·키워드로 검색"
          className="w-full bg-transparent text-[#16161D] outline-none placeholder:text-[#B0B0BD]"
        />
        {q && (
          <button onClick={() => setQ("")} className="text-sm text-[#9A9AA8] hover:text-[#5B54E8]">지우기</button>
        )}
      </div>

      {/* filters */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => {
            const on = cat === c.key;
            return (
              <button
                key={c.key}
                onClick={() => setCat(c.key)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${on ? "bg-[#5B54E8] text-white" : "bg-white text-[#4A4A57] ring-1 ring-[#ECECF3] hover:ring-[#C9C6F5]"}`}
              >
                {c.label}
              </button>
            );
          })}
        </div>
        <div className="flex items-center gap-3 text-sm text-[#8A8A99]">
          <SlidersHorizontal className="size-4" />
          {SORTS.map((s) => (
            <button
              key={s.key}
              onClick={() => setSort(s.key)}
              className={`transition-colors ${sort === s.key ? "font-medium text-[#16161D]" : "hover:text-[#5B54E8]"}`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-5 text-sm text-[#8A8A99]">
        총 <span className="font-medium text-[#16161D]">{results.length}</span>개 강의
      </p>

      {/* grid */}
      {results.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-[#DADAE6] bg-white py-20 text-center text-[#8A8A99]">
          <p>검색 결과가 없어요. 다른 키워드로 찾아보세요.</p>
        </div>
      ) : (
        <motion.div layout className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {results.map((c) => (
              <CourseCard key={c.id} c={c} />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
