"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";
import { BeanCheckout, type CartLine } from "./bean-checkout";

type Bean = {
  origin: string;
  name: string;
  notes: string[];
  roast: string;
  roastLevel: number; // 1(라이트) ~ 5(다크)
  price: number; // 250g 기준
};

const BEANS: Bean[] = [
  {
    origin: "ETHIOPIA",
    name: "예가체프",
    notes: ["자스민", "베르가못", "레몬"],
    roast: "미디엄 라이트",
    roastLevel: 2,
    price: 18000,
  },
  {
    origin: "COLOMBIA",
    name: "수프리모",
    notes: ["카라멜", "견과", "다크초콜릿"],
    roast: "미디엄",
    roastLevel: 3,
    price: 16000,
  },
  {
    origin: "GUATEMALA",
    name: "안티구아",
    notes: ["흑설탕", "오렌지", "스모키"],
    roast: "미디엄 다크",
    roastLevel: 4,
    price: 17000,
  },
  {
    origin: "KENYA",
    name: "니에리 AA",
    notes: ["블랙커런트", "자몽", "와인"],
    roast: "미디엄 라이트",
    roastLevel: 2,
    price: 19000,
  },
  {
    origin: "PANAMA",
    name: "게이샤",
    notes: ["자스민", "복숭아", "홍차"],
    roast: "라이트",
    roastLevel: 1,
    price: 24000,
  },
  {
    origin: "BRAZIL",
    name: "세하도",
    notes: ["헤이즐넛", "밀크초콜릿", "캐러멜"],
    roast: "미디엄 다크",
    roastLevel: 4,
    price: 15000,
  },
];

function RoastGauge({ level }: { level: number }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((i) => (
          <span
            key={i}
            className={cn(
              "h-1.5 w-5 rounded-full transition-colors",
              i <= level ? "bg-[#8B5E3C]" : "bg-[#E3D9C8]",
            )}
          />
        ))}
      </div>
    </div>
  );
}

export function BeanStore() {
  const [qty, setQty] = useState<Record<string, number>>(
    Object.fromEntries(BEANS.map((b) => [b.name, 1])),
  );
  const [cart, setCart] = useState<Record<string, number>>({});
  const [toast, setToast] = useState<string | null>(null);
  const [checkout, setCheckout] = useState(false);

  const setQ = (name: string, d: number) =>
    setQty((q) => ({ ...q, [name]: Math.max(1, Math.min(9, (q[name] ?? 1) + d)) }));

  const add = (b: Bean) => {
    const n = qty[b.name] ?? 1;
    setCart((c) => ({ ...c, [b.name]: (c[b.name] ?? 0) + n }));
    setToast(`${b.name} ${n}봉 담았어요`);
    window.clearTimeout((add as unknown as { _t?: number })._t);
    (add as unknown as { _t?: number })._t = window.setTimeout(() => setToast(null), 1800);
  };

  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const cartLines: CartLine[] = Object.entries(cart)
    .filter(([, n]) => n > 0)
    .map(([name, n]) => ({
      name,
      qty: n,
      price: BEANS.find((b) => b.name === name)?.price ?? 0,
    }));
  const cartTotal = cartLines.reduce((sum, l) => sum + l.qty * l.price, 0);

  return (
    <div className="relative">
      <div className="grid gap-6 md:grid-cols-3">
        {BEANS.map((b) => (
          <div
            key={b.name}
            className="flex h-full flex-col gap-4 rounded-3xl border border-[#E3D9C8] bg-[#FBF8F2] p-8"
          >
            <div className="flex items-start justify-between">
              <span className="text-xs tracking-[0.25em] text-[#A2937B]">{b.origin}</span>
              <span className="rounded-full bg-[#EFE7D8] px-2.5 py-1 text-[11px] text-[#8B5E3C]">
                {b.roast}
              </span>
            </div>

            <h3 className="font-serif text-2xl text-[#2B2420]">{b.name}</h3>

            {/* 로스팅 게이지 */}
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#A2937B]">로스팅</span>
              <RoastGauge level={b.roastLevel} />
            </div>

            {/* 테이스팅 노트 칩 */}
            <div className="flex flex-wrap gap-2">
              {b.notes.map((note) => (
                <span
                  key={note}
                  className="rounded-full border border-[#E3D9C8] bg-white px-3 py-1 text-xs text-[#7A7060]"
                >
                  {note}
                </span>
              ))}
            </div>

            <div className="mt-auto border-t border-[#E3D9C8] pt-4">
              <div className="mb-4 flex items-end justify-between">
                <span className="text-xs text-[#A2937B]">250g</span>
                <span className="font-serif text-xl text-[#2B2420]">
                  {b.price.toLocaleString("ko-KR")}원
                </span>
              </div>

              <div className="flex items-center gap-3">
                {/* 수량 스텝퍼 */}
                <div className="flex items-center rounded-full border border-[#E3D9C8]">
                  <button
                    onClick={() => setQ(b.name, -1)}
                    aria-label="수량 감소"
                    className="grid size-9 place-items-center text-[#8B5E3C] transition-colors hover:text-[#2B2420]"
                  >
                    <Minus className="size-4" />
                  </button>
                  <span className="w-6 text-center font-serif text-[#2B2420]">
                    {qty[b.name]}
                  </span>
                  <button
                    onClick={() => setQ(b.name, 1)}
                    aria-label="수량 증가"
                    className="grid size-9 place-items-center text-[#8B5E3C] transition-colors hover:text-[#2B2420]"
                  >
                    <Plus className="size-4" />
                  </button>
                </div>

                {/* 담기 */}
                <button
                  onClick={() => add(b)}
                  className="flex-1 rounded-full bg-[#8B5E3C] py-2.5 text-sm text-[#F7F3EC] transition-colors hover:bg-[#6f4a2f]"
                >
                  담기
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 장바구니 요약 (담으면 등장) */}
      <AnimatePresence>
        {cartCount > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="pointer-events-none sticky bottom-6 z-20 mt-8 flex justify-center"
          >
            <div className="pointer-events-auto flex items-center gap-4 rounded-full border border-[#E3D9C8] bg-[#2B2420] px-5 py-3 text-[#F7F3EC] shadow-xl">
              <span className="relative">
                <ShoppingBag className="size-5" />
                <span className="absolute -right-2 -top-2 grid size-4 place-items-center rounded-full bg-[#C9A06A] text-[10px] text-[#2B2420]">
                  {cartCount}
                </span>
              </span>
              <span className="text-sm">
                장바구니 <b>{cartCount}</b>봉 · {cartTotal.toLocaleString("ko-KR")}원
              </span>
              <button
                onClick={() => setCheckout(true)}
                className="rounded-full bg-[#C9A06A] px-4 py-1.5 text-sm text-[#2B2420] transition-colors hover:bg-[#b98f57]"
              >
                주문하기
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 토스트 */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-24 left-1/2 z-30 -translate-x-1/2 rounded-full bg-[#2B2420]/95 px-5 py-2.5 text-sm text-[#F7F3EC] shadow-lg"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 체크아웃 (게스트) */}
      <AnimatePresence>
        {checkout && cartLines.length > 0 && (
          <BeanCheckout
            items={cartLines}
            onClose={() => setCheckout(false)}
            onComplete={() => setCart({})}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
