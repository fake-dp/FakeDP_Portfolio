"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "./cart-provider";
import { FREE_SHIP, won } from "./products";

export function CartDrawer() {
  const { open, setOpen, lines, total, setQty, remove } = useCart();
  const remain = Math.max(0, FREE_SHIP - total);
  const progress = Math.min(100, (total / FREE_SHIP) * 100);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="fixed inset-0 z-50 bg-[#1A1A17]/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
          <motion.aside
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-[400px] flex-col bg-[#FAFAF8] shadow-2xl"
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.32, ease: [0.32, 0.72, 0, 1] }}
          >
            <div className="flex items-center justify-between border-b border-[#E7E3DB] px-5 py-4">
              <h2 className="text-sm font-medium tracking-[0.15em] text-[#1A1A17]">SHOPPING BAG</h2>
              <button aria-label="닫기" onClick={() => setOpen(false)}><X className="size-5 text-[#4A463E]" /></button>
            </div>

            <div className="border-b border-[#E7E3DB] px-5 py-4">
              {remain > 0 ? (
                <p className="text-xs text-[#4A463E]"><span className="font-medium text-[#1A1A17]">{won(remain)}</span> 더 담으면 무료배송</p>
              ) : (
                <p className="text-xs font-medium text-[#1A1A17]">무료배송 대상입니다 🎉</p>
              )}
              <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-[#E7E3DB]">
                <motion.div className="h-full rounded-full bg-[#1A1A17]" animate={{ width: `${progress}%` }} transition={{ duration: 0.4 }} />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-5">
              {lines.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-3 text-center text-[#A7A192]">
                  <ShoppingBag className="size-8" strokeWidth={1.2} />
                  <p className="text-sm">백에 담긴 상품이 없습니다.</p>
                </div>
              ) : (
                <ul className="divide-y divide-[#E7E3DB]">
                  {lines.map((l) => (
                    <li key={l.key} className="flex gap-3 py-4">
                      <div className="relative h-24 w-20 shrink-0 overflow-hidden bg-[#ECE8E0]">
                        <Image src={l.image} alt={l.name} fill sizes="80px" className="object-cover" />
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <p className="truncate text-sm text-[#1A1A17]">{l.name}</p>
                          <button aria-label="삭제" onClick={() => remove(l.key)} className="shrink-0 text-[#B7B1A2] hover:text-[#1A1A17]"><X className="size-4" /></button>
                        </div>
                        <p className="mt-0.5 text-xs text-[#A7A192]">{l.color} · {l.size}</p>
                        <div className="mt-auto flex items-center justify-between">
                          <div className="flex items-center border border-[#E7E3DB]">
                            <button aria-label="감소" onClick={() => setQty(l.key, l.qty - 1)} className="grid size-7 place-items-center text-[#4A463E] hover:text-[#1A1A17]"><Minus className="size-3.5" /></button>
                            <span className="w-7 text-center text-sm text-[#1A1A17]">{l.qty}</span>
                            <button aria-label="증가" onClick={() => setQty(l.key, l.qty + 1)} className="grid size-7 place-items-center text-[#4A463E] hover:text-[#1A1A17]"><Plus className="size-3.5" /></button>
                          </div>
                          <p className="text-sm font-medium text-[#1A1A17]">{won(l.price * l.qty)}</p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="border-t border-[#E7E3DB] px-5 py-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm text-[#4A463E]">결제 예상 금액</span>
                <span className="text-lg font-medium text-[#1A1A17]">{won(total)}</span>
              </div>
              <div className="flex gap-2">
                <Link href="/demo/avec/cart" onClick={() => setOpen(false)} className="flex-1 border border-[#1A1A17] py-3.5 text-center text-xs font-medium tracking-[0.1em] text-[#1A1A17] transition-colors hover:bg-[#F0ECE3]">백 보기</Link>
                <Link href="/demo/avec/cart" onClick={() => setOpen(false)} className={`flex-1 bg-[#1A1A17] py-3.5 text-center text-xs font-medium tracking-[0.1em] text-white transition-colors hover:bg-[#333] ${lines.length === 0 ? "pointer-events-none opacity-40" : ""}`}>주문하기</Link>
              </div>
              <p className="mt-3 text-center text-[11px] text-[#A7A192]">데모 화면 · 실제 결제는 이뤄지지 않습니다</p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
