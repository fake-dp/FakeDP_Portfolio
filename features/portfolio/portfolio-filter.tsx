"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CaseCard } from "@/components/common/case-card";
import { portfolio } from "@/content/portfolio";
import { cn } from "@/lib/utils";
import type { PortfolioCase } from "@/types/content";

type Filter = { key: string; label: string; count: number };

// 필터 옵션은 케이스에서 자동 도출(등장 순서 유지) → 새 카테고리 추가 시 자동 반영.
function buildFilters(cases: PortfolioCase[]): Filter[] {
  const labelByCat = new Map<string, string>();
  const countByCat = new Map<string, number>();
  for (const c of cases) {
    if (!labelByCat.has(c.category)) labelByCat.set(c.category, c.label);
    countByCat.set(c.category, (countByCat.get(c.category) ?? 0) + 1);
  }
  return [
    { key: "all", label: "전체", count: cases.length },
    ...[...labelByCat].map(([key, label]) => ({
      key,
      label,
      count: countByCat.get(key) ?? 0,
    })),
  ];
}

export function PortfolioFilter({ cases = portfolio }: { cases?: PortfolioCase[] }) {
  const [active, setActive] = useState("all");
  const filters = useMemo(() => buildFilters(cases), [cases]);
  const visible = active === "all" ? cases : cases.filter((c) => c.category === active);

  return (
    <div className="flex flex-col gap-8">
      {/* 필터 칩 */}
      <div className="flex flex-wrap gap-2">
        {filters.map((f) => {
          const on = active === f.key;
          return (
            <button
              key={f.key}
              onClick={() => setActive(f.key)}
              aria-pressed={on}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-body-sm transition-colors",
                on
                  ? "border-neutral-900 bg-neutral-900 text-white"
                  : "border-border text-neutral-600 hover:border-neutral-900 hover:text-neutral-900",
              )}
            >
              {f.label}
              <span className={cn("text-caption", on ? "text-white/60" : "text-neutral-400")}>
                {f.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* 그리드 (필터 전환 시 재배치 애니메이션) */}
      <motion.div
        layout
        className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {visible.map((c) => (
            <motion.div
              key={c.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <CaseCard case={c} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
