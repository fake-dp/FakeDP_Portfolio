"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const IMAGES = [
  { src: "/demo/cafe/gallery-space.jpg", alt: "컵을 정리하는 바리스타", cell: "col-span-2 row-span-2 aspect-square" },
  { src: "/demo/cafe/gallery-beans.jpg", alt: "원두와 드리퍼", cell: "aspect-square" },
  { src: "/demo/cafe/gallery-bar.jpg", alt: "에스프레소 머신과 컵", cell: "aspect-square" },
  { src: "/demo/cafe/gallery-seats.jpg", alt: "창가 좌석", cell: "col-span-2 aspect-[2/1]" },
  { src: "/demo/cafe/about.jpg", alt: "카페 공간", cell: "aspect-square" },
  { src: "/demo/cafe/signature.jpg", alt: "시그니처 음료", cell: "aspect-square" },
];

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const [touchX, setTouchX] = useState<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const move = useCallback(
    (dir: number) =>
      setOpen((i) => (i === null ? i : (i + dir + IMAGES.length) % IMAGES.length)),
    [],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close, move]);

  return (
    <>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {IMAGES.map((img, i) => (
          <button
            key={img.src}
            onClick={() => setOpen(i)}
            className={cn(
              "group relative overflow-hidden rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5E3C]",
              img.cell,
            )}
            aria-label={`${img.alt} 크게 보기`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </button>
        ))}
      </div>

      {/* 라이트박스 */}
      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-[#1A1512]/95 p-4"
            onClick={close}
          >
            <button
              onClick={close}
              aria-label="닫기"
              className="absolute right-5 top-5 text-[#E8DCC8] transition-colors hover:text-white"
            >
              <X className="size-7" />
            </button>
            {/* 이미지 카운터 */}
            <span className="absolute left-1/2 top-6 -translate-x-1/2 text-sm tracking-[0.2em] text-[#E8DCC8]/80">
              {open + 1} / {IMAGES.length}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                move(-1);
              }}
              aria-label="이전"
              className="absolute left-4 text-[#E8DCC8] transition-colors hover:text-white md:left-8"
            >
              <ChevronLeft className="size-9" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                move(1);
              }}
              aria-label="다음"
              className="absolute right-4 text-[#E8DCC8] transition-colors hover:text-white md:right-8"
            >
              <ChevronRight className="size-9" />
            </button>

            <motion.div
              key={open}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              className="relative h-[75vh] w-full max-w-4xl"
              onClick={(e) => e.stopPropagation()}
              onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
              onTouchEnd={(e) => {
                if (touchX === null) return;
                const dx = e.changedTouches[0].clientX - touchX;
                if (Math.abs(dx) > 50) move(dx < 0 ? 1 : -1);
                setTouchX(null);
              }}
            >
              <Image
                src={IMAGES[open].src}
                alt={IMAGES[open].alt}
                fill
                sizes="90vw"
                className="rounded-xl object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
