"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { GALLERY_CATS, WORKS } from "./data";

export function WorkGallery() {
  const [cat, setCat] = useState<"all" | "nail" | "hair" | "color">("all");
  const shown = cat === "all" ? WORKS : WORKS.filter((w) => w.cat === cat);

  return (
    <div>
      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {GALLERY_CATS.map((c) => {
          const on = cat === c.key;
          return (
            <button
              key={c.key}
              onClick={() => setCat(c.key)}
              className={`rounded-full border px-5 py-2 text-sm transition-colors ${
                on
                  ? "border-[#2A2224] bg-[#2A2224] text-white"
                  : "border-[#E4D9DC] text-[#6E6266] hover:border-[#C9B4BC]"
              }`}
            >
              {c.label}
            </button>
          );
        })}
      </div>

      <motion.div layout className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {shown.map((w) => (
            <motion.figure
              key={w.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className="group relative aspect-[3/4] overflow-hidden rounded-xl bg-[#EDE3E6]"
            >
              <Image
                src={w.image}
                alt={w.label}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-3 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100">
                {w.label}
              </figcaption>
            </motion.figure>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
