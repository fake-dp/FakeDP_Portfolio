"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ProductCard } from "./product-card";
import { CATEGORIES, PRODUCTS, type Category } from "./products";

type Sort = "recommend" | "priceLow" | "priceHigh" | "review";

const SORTS: { key: Sort; label: string }[] = [
  { key: "recommend", label: "추천순" },
  { key: "priceLow", label: "낮은 가격순" },
  { key: "priceHigh", label: "높은 가격순" },
  { key: "review", label: "후기 많은순" },
];

export function ShopListing({ initial = "all" }: { initial?: Category | "all" }) {
  const [tab, setTab] = useState<Category | "all">(initial);
  const [sort, setSort] = useState<Sort>("recommend");

  const shown = useMemo(() => {
    const base =
      tab === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === tab);
    const arr = [...base];
    if (sort === "priceLow") arr.sort((a, b) => a.price - b.price);
    else if (sort === "priceHigh") arr.sort((a, b) => b.price - a.price);
    else if (sort === "review") arr.sort((a, b) => b.reviewCount - a.reviewCount);
    return arr;
  }, [tab, sort]);

  return (
    <div>
      {/* category chips */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((c) => {
          const active = tab === c.key;
          return (
            <button
              key={c.key}
              onClick={() => setTab(c.key)}
              className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                active
                  ? "border-[#232019] bg-[#232019] text-[#F6F3ED]"
                  : "border-[#E4DDD0] bg-transparent text-[#5A5348] hover:border-[#C7BEAD]"
              }`}
            >
              {c.label}
            </button>
          );
        })}
      </div>

      {/* count + sort */}
      <div className="mt-6 flex items-center justify-between border-b border-[#E4DDD0] pb-4">
        <p className="text-sm text-[#7A7263]">
          총 <span className="text-[#232019]">{shown.length}</span>개
        </p>
        <div className="flex gap-3 text-sm">
          {SORTS.map((s) => (
            <button
              key={s.key}
              onClick={() => setSort(s.key)}
              className={`transition-colors ${
                sort === s.key
                  ? "text-[#232019]"
                  : "text-[#A79E8E] hover:text-[#5A5348]"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* grid */}
      <motion.div
        layout
        className="mt-8 grid grid-cols-2 gap-x-5 gap-y-9 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
