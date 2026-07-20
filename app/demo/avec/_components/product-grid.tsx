"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ProductCard } from "./product-card";
import { CATEGORIES, PRODUCTS, type Cat } from "./products";

export function ProductGrid({ initial = "all" }: { initial?: Cat | "all" }) {
  const [cat, setCat] = useState<Cat | "all">(initial);
  const shown = cat === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === cat);

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-6 border-b border-[#E7E3DB] pb-4">
        {CATEGORIES.map((c) => {
          const on = cat === c.key;
          return (
            <button
              key={c.key}
              onClick={() => setCat(c.key)}
              className={`text-sm tracking-[0.05em] transition-colors ${on ? "font-medium text-[#1A1A17]" : "text-[#A7A192] hover:text-[#4A463E]"}`}
            >
              {c.label}
            </button>
          );
        })}
      </div>
      <motion.div layout className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => <ProductCard key={p.id} p={p} />)}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
