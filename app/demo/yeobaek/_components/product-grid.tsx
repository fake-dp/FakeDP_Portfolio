"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useCart } from "./cart-provider";
import { CATEGORIES, PRODUCTS, won, type Category } from "./products";

export function ProductGrid() {
  const { add } = useCart();
  const [tab, setTab] = useState<Category | "all">("all");

  const shown =
    tab === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === tab);

  return (
    <div>
      {/* category tabs */}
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

      {/* grid */}
      <motion.div layout className="grid grid-cols-2 gap-x-5 gap-y-9 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <motion.article
              key={p.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              className="group"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md bg-[#ECE7DD]">
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  sizes="(max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                {p.badge && (
                  <span
                    className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-medium tracking-wide ${
                      p.badge === "NEW"
                        ? "bg-[#A6603D] text-[#F6F3ED]"
                        : "bg-[#232019] text-[#F6F3ED]"
                    }`}
                  >
                    {p.badge}
                  </span>
                )}
                {/* quick add */}
                <button
                  aria-label={`${p.name} 장바구니 담기`}
                  onClick={() =>
                    add({
                      id: p.id,
                      name: p.name,
                      price: p.price,
                      option: p.colors[0],
                      image: p.image,
                    })
                  }
                  className="absolute bottom-3 right-3 grid size-10 translate-y-2 place-items-center rounded-full bg-[#F6F3ED] text-[#232019] opacity-0 shadow-md transition-all duration-300 hover:bg-[#A6603D] hover:text-[#F6F3ED] group-hover:translate-y-0 group-hover:opacity-100"
                >
                  <Plus className="size-5" />
                </button>
              </div>
              <div className="mt-3.5">
                <h3 className="text-sm text-[#232019]">{p.name}</h3>
                <p className="mt-1 line-clamp-1 text-xs text-[#9A9284]">{p.desc}</p>
                <p className="mt-2 text-sm font-medium text-[#232019]">{won(p.price)}</p>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
