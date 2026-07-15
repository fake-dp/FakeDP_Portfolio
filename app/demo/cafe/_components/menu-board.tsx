"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

type Item = { name: string; price: string; desc?: string };

const CATEGORIES: { key: string; label: string; items: Item[] }[] = [
  {
    key: "coffee",
    label: "커피",
    items: [
      { name: "에스프레소", price: "4,000", desc: "깊고 진한 한 잔" },
      { name: "아메리카노", price: "4,500", desc: "산뜻한 데일리 커피" },
      { name: "플랫 화이트", price: "5,000", desc: "벨벳 같은 우유 거품" },
      { name: "카페 라떼", price: "5,000", desc: "부드러운 밸런스" },
      { name: "핸드드립", price: "6,000", desc: "매일 바뀌는 싱글 오리진" },
      { name: "콜드브루", price: "5,000", desc: "12시간 저온 추출" },
    ],
  },
  {
    key: "non",
    label: "논커피",
    items: [
      { name: "밀크 브루", price: "5,500", desc: "부드러운 콜드브루 라떼" },
      { name: "자몽 에이드", price: "6,000", desc: "상큼한 시즌 에이드" },
      { name: "핫 초콜릿", price: "5,500", desc: "진한 다크 초콜릿" },
      { name: "캐모마일 티", price: "5,000", desc: "잠들기 전 한 잔" },
    ],
  },
  {
    key: "dessert",
    label: "디저트",
    items: [
      { name: "바스크 치즈케이크", price: "6,500", desc: "겉은 진하게, 속은 촉촉하게" },
      { name: "버터 스콘", price: "4,000", desc: "매일 아침 구움" },
      { name: "브라우니", price: "4,500", desc: "묵직한 초콜릿" },
      { name: "크로플", price: "5,000", desc: "바삭한 크로와상 와플" },
    ],
  },
];

export function MenuBoard() {
  const [active, setActive] = useState("coffee");
  const cat = CATEGORIES.find((c) => c.key === active) ?? CATEGORIES[0];

  return (
    <div>
      {/* 카테고리 탭 */}
      <div className="mb-10 flex gap-8 border-b border-[#E3D9C8]">
        {CATEGORIES.map((c) => (
          <button
            key={c.key}
            onClick={() => setActive(c.key)}
            className={cn(
              "relative -mb-px pb-4 font-serif text-lg transition-colors",
              active === c.key ? "text-[#2B2420]" : "text-[#A2937B] hover:text-[#5C5347]",
            )}
          >
            {c.label}
            {active === c.key && (
              <motion.span
                layoutId="menu-underline"
                className="absolute inset-x-0 -bottom-px h-0.5 bg-[#8B5E3C]"
              />
            )}
          </button>
        ))}
      </div>

      {/* 메뉴 리스트 (탭 전환 애니메이션) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-x-16 gap-y-2 md:grid-cols-2"
        >
          {cat.items.map((m) => (
            <div
              key={m.name}
              className="flex items-baseline gap-4 border-b border-[#E3D9C8] py-4"
            >
              <div className="flex flex-col">
                <span className="font-serif text-xl text-[#2B2420]">{m.name}</span>
                {m.desc && <span className="text-sm text-[#7A7060]">{m.desc}</span>}
              </div>
              <span className="h-px flex-1 border-b border-dotted border-[#C9BBA5]" />
              <span className="text-[#8B5E3C]">{m.price}</span>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
