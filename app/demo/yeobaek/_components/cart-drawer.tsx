"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { useShop } from "./cart-provider";
import { FREE_SHIPPING, won } from "./products";

export function CartDrawer() {
  const { open, setOpen, lines, total, setQty, remove } = useShop();

  const remain = Math.max(0, FREE_SHIPPING - total);
  const progress = Math.min(100, (total / FREE_SHIPPING) * 100);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-50 bg-[#232019]/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
          <motion.aside
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-[400px] flex-col bg-[#F6F3ED] shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.32, ease: [0.32, 0.72, 0, 1] }}
          >
            {/* header */}
            <div className="flex items-center justify-between border-b border-[#E4DDD0] px-5 py-4">
              <h2 className="font-[family-name:var(--font-yeobaek-serif)] text-lg tracking-wide text-[#232019]">
                장바구니
              </h2>
              <button aria-label="닫기" onClick={() => setOpen(false)}>
                <X className="size-5 text-[#5A5348]" />
              </button>
            </div>

            {/* free-shipping progress */}
            <div className="border-b border-[#E4DDD0] px-5 py-4">
              {remain > 0 ? (
                <p className="text-xs text-[#5A5348]">
                  <span className="font-medium text-[#A6603D]">{won(remain)}</span> 더
                  담으면 <b className="text-[#232019]">무료배송</b>
                </p>
              ) : (
                <p className="text-xs font-medium text-[#A6603D]">무료배송 대상입니다 🎉</p>
              )}
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E4DDD0]">
                <motion.div
                  className="h-full rounded-full bg-[#A6603D]"
                  animate={{ width: `${progress}%` }}
                  transition={{ type: "tween", duration: 0.4 }}
                />
              </div>
            </div>

            {/* lines */}
            <div className="flex-1 overflow-y-auto px-5">
              {lines.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-3 text-center text-[#9A9284]">
                  <ShoppingBag className="size-8" strokeWidth={1.2} />
                  <p className="text-sm">담긴 상품이 없습니다.</p>
                </div>
              ) : (
                <ul className="divide-y divide-[#E4DDD0]">
                  {lines.map((l) => (
                    <li key={l.key} className="flex gap-3 py-4">
                      <div className="relative size-20 shrink-0 overflow-hidden rounded bg-[#ECE7DD]">
                        <Image src={l.image} alt={l.name} fill sizes="80px" className="object-cover" />
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <p className="truncate text-sm text-[#232019]">{l.name}</p>
                          <button
                            aria-label="삭제"
                            onClick={() => remove(l.key)}
                            className="shrink-0 text-[#B4AC9D] hover:text-[#A6603D]"
                          >
                            <X className="size-4" />
                          </button>
                        </div>
                        <p className="mt-0.5 text-xs text-[#9A9284]">{l.option}</p>
                        <div className="mt-auto flex items-center justify-between">
                          <div className="flex items-center rounded border border-[#E4DDD0]">
                            <button
                              aria-label="수량 감소"
                              onClick={() => setQty(l.key, l.qty - 1)}
                              className="grid size-7 place-items-center text-[#5A5348] hover:text-[#A6603D]"
                            >
                              <Minus className="size-3.5" />
                            </button>
                            <span className="w-7 text-center text-sm text-[#232019]">{l.qty}</span>
                            <button
                              aria-label="수량 증가"
                              onClick={() => setQty(l.key, l.qty + 1)}
                              className="grid size-7 place-items-center text-[#5A5348] hover:text-[#A6603D]"
                            >
                              <Plus className="size-3.5" />
                            </button>
                          </div>
                          <p className="text-sm font-medium text-[#232019]">{won(l.price * l.qty)}</p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* footer */}
            <div className="border-t border-[#E4DDD0] px-5 py-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm text-[#5A5348]">결제 예상 금액</span>
                <span className="font-[family-name:var(--font-yeobaek-serif)] text-xl text-[#232019]">
                  {won(total)}
                </span>
              </div>
              <div className="flex gap-2">
                <Link
                  href="/demo/yeobaek/cart"
                  onClick={() => setOpen(false)}
                  className="flex-1 border border-[#232019] py-3.5 text-center text-sm tracking-[0.05em] text-[#232019] transition-colors hover:bg-[#EFEAE0]"
                >
                  장바구니 보기
                </Link>
                <Link
                  href="/demo/yeobaek/cart"
                  onClick={() => setOpen(false)}
                  aria-disabled={lines.length === 0}
                  className={`flex-1 bg-[#232019] py-3.5 text-center text-sm tracking-[0.05em] text-[#F6F3ED] transition-colors hover:bg-[#3A342A] ${
                    lines.length === 0 ? "pointer-events-none opacity-40" : ""
                  }`}
                >
                  주문하기
                </Link>
              </div>
              <p className="mt-3 text-center text-[11px] text-[#9A9284]">
                데모 화면입니다 · 실제 결제는 이뤄지지 않습니다
              </p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
