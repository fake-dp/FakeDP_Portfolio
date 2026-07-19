"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CaseCard } from "@/components/common/case-card";
import { publishedPortfolio } from "@/content/portfolio";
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

export function PortfolioFilter({ cases = publishedPortfolio }: { cases?: PortfolioCase[] }) {
  const [active, setActive] = useState("all");
  const [stuck, setStuck] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const filters = useMemo(() => buildFilters(cases), [cases]);
  const visible = active === "all" ? cases : cases.filter((c) => c.category === active);
  const activeLabel = filters.find((f) => f.key === active)?.label ?? "전체";

  // sentinel이 헤더(72px) 위로 사라지면 필터 바가 "붙은" 상태 → 보더 표시
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => setStuck(!e.isIntersecting),
      { rootMargin: "-73px 0px 0px 0px", threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // 필터 클릭 시: 스크롤이 결과 상단보다 아래에 있으면 상단으로 올려줌
  // (끝까지 내린 상태에서 필터를 눌러도 결과가 안 보이던 문제 해결)
  const onSelect = (key: string) => {
    setActive(key);
    const el = sentinelRef.current;
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 80; // 헤더(72px) 여유
    if (window.scrollY > y) window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <div className="flex flex-col gap-6">
      <div ref={sentinelRef} aria-hidden className="h-0" />
      {/* 필터 바: 헤더(72px) 아래 sticky. 모바일=가로 스크롤 / 데스크톱=줄바꿈 */}
      <div
        className={cn(
          "sticky top-[72px] z-30 -mx-4 border-b bg-background/85 px-4 py-3 backdrop-blur-md transition-colors",
          stuck ? "border-border" : "border-transparent",
        )}
      >
        <div
          className={cn(
            "flex gap-2",
            "flex-nowrap overflow-x-auto md:flex-wrap",
            "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          )}
        >
          {filters.map((f) => {
            const on = active === f.key;
            return (
              <button
                key={f.key}
                onClick={() => onSelect(f.key)}
                aria-pressed={on}
                className={cn(
                  "relative shrink-0 rounded-full px-4 py-2 text-body-sm transition-colors",
                  on ? "text-white" : "text-neutral-600 hover:text-neutral-900",
                )}
              >
                {/* 활성 pill: 칩 사이를 부드럽게 이동 */}
                {on && (
                  <motion.span
                    layoutId="portfolio-filter-pill"
                    className="absolute inset-0 rounded-full bg-neutral-900"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  {f.label}
                  <span className={cn("text-caption", on ? "text-white/55" : "text-neutral-400")}>
                    {f.count}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 결과 개수 */}
      <p className="text-body-sm text-neutral-500" aria-live="polite">
        {active === "all" ? (
          <>전체 <b className="font-semibold text-neutral-900">{visible.length}</b>개 프로젝트</>
        ) : (
          <>
            <b className="font-semibold text-neutral-900">{activeLabel}</b> · {visible.length}개
          </>
        )}
      </p>

      {/* 그리드 (필터 전환 시 재배치 애니메이션) */}
      {/* initial={false}: 첫 렌더는 애니메이션 없이 보이는 상태로 → SSR/모바일에서 카드가 opacity:0에 갇히는 문제 방지. 필터 전환 시엔 정상 애니메이션. */}
      <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((c) => (
            <motion.div
              key={c.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="h-full"
            >
              <CaseCard case={c} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
