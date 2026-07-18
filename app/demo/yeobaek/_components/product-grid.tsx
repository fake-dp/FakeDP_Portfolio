"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ProductCard } from "./product-card";
import { CATEGORIES, PRODUCTS, type Category } from "./products";

export function ProductGrid({ initial = "all" }: { initial?: Category | "all" }) {
  const [tab, setTab] = useState<Category | "all">(initial);

  const shown =
    tab === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === tab);

  return (
    <div>
      <div className="mb-8 flex flex-wrap justify-center gap-2">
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

      <motion.div layout className="grid grid-cols-2 gap-x-5 gap-y-9 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
