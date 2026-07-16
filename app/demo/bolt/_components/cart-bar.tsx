"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Minus, Plus, ShoppingBag, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCart } from "./cart-context";

const PAYMENTS = ["카드", "현장결제", "카카오페이"];
const won = (n: number) => `${n.toLocaleString("ko-KR")}원`;

export function CartBar() {
  const { items, count, total, inc, dec, clear, flash } = useCart();
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const [pay, setPay] = useState("카드");
  const [toast, setToast] = useState<string | null>(null);

  // 담길 때마다 토스트 (nonce 변화 감지). 첫 setState는 다음 프레임에(effect 동기 setState 회피).
  useEffect(() => {
    if (!flash) return;
    const raf = requestAnimationFrame(() => setToast(flash.name));
    const t = setTimeout(() => setToast(null), 2000);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
    };
  }, [flash]);

  const close = () => {
    setOpen(false);
    setDone(false);
  };

  return (
    <>
      {/* 담김 토스트 (상단 중앙) */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ y: -24, opacity: 0, rotate: -3 }}
            animate={{ y: 0, opacity: 1, rotate: -2 }}
            exit={{ y: -24, opacity: 0 }}
            transition={{ type: "spring", stiffness: 420, damping: 24 }}
            className="fixed left-1/2 top-20 z-[60] -translate-x-1/2"
          >
            <div className="flex items-center gap-2.5 border-[3px] border-[#111] bg-[#FFE01B] px-4 py-2.5 shadow-[4px_4px_0_0_#111]">
              <span className="grid size-6 place-items-center rounded-full border-2 border-[#111] bg-[#4CAF50] text-[#FFFCF2]">
                <Check className="size-4" />
              </span>
              <span className="font-bold text-[#111]">
                <b className="font-[family-name:var(--font-bolt-display)]">{toast}</b> 담았어요!
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 하단 도킹 TRAY 바 */}
      <AnimatePresence>
        {count > 0 && !open && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
            className="fixed inset-x-0 bottom-0 z-40 border-t-[3px] border-[#111] bg-[#FFE01B]"
          >
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
              <div className="flex items-center gap-3 font-bold text-[#111]">
                <span className="relative">
                  <ShoppingBag className="size-6" />
                  <motion.span
                    key={count}
                    initial={{ scale: 1.6 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 18 }}
                    className="absolute -right-2 -top-2 grid size-4 place-items-center rounded-full border-2 border-[#111] bg-[#FF5FA2] text-[10px]"
                  >
                    {count}
                  </motion.span>
                </span>
                <span className="font-[family-name:var(--font-bolt-display)] text-lg">
                  TRAY · {won(total)}
                </span>
              </div>
              <button
                onClick={() => setOpen(true)}
                className="border-[3px] border-[#111] bg-[#2B4DFF] px-6 py-2.5 font-bold text-[#FFFCF2] shadow-[3px_3px_0_0_#111] transition-transform hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_0_#111]"
              >
                픽업 주문하기 →
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 풀스크린 주문 화면 */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-[#FFFCF2]"
          >
            {/* 상단 바 */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b-[3px] border-[#111] bg-[#FF5FA2] px-6 py-4">
              <span className="font-[family-name:var(--font-bolt-display)] text-2xl text-[#111]">
                {done ? "주문 완료!" : "MY TRAY"}
              </span>
              <button
                onClick={close}
                aria-label="닫기"
                className="border-[3px] border-[#111] bg-[#FFFCF2] p-1.5 shadow-[3px_3px_0_0_#111] transition-transform hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_0_#111]"
              >
                <X className="size-5 text-[#111]" />
              </button>
            </div>

            {done ? (
              <div className="mx-auto flex max-w-lg flex-col items-center gap-5 px-6 py-24 text-center">
                <span className="text-7xl">🎉</span>
                <h2 className="font-[family-name:var(--font-bolt-display)] text-4xl text-[#111]">
                  주문 접수 완료
                </h2>
                <div className="w-full border-[3px] border-[#111] bg-[#FFE01B] p-5 shadow-[6px_6px_0_0_#111]">
                  <p className="font-bold text-[#111]">
                    주문번호 <b>BB-0714</b> · {pay} 결제
                  </p>
                  <p className="mt-1 text-sm text-[#111]/70">준비되면 문자로 알려드릴게요. (약 10분)</p>
                </div>
                <p className="text-xs text-[#111]/50">* 데모 화면 — 실제 주문·결제는 되지 않습니다.</p>
                <button
                  onClick={() => {
                    clear();
                    close();
                  }}
                  className="mt-2 border-[3px] border-[#111] bg-[#2B4DFF] px-8 py-3 font-bold text-[#FFFCF2] shadow-[4px_4px_0_0_#111] transition-transform hover:translate-x-1 hover:translate-y-1 hover:shadow-[1px_1px_0_0_#111]"
                >
                  확인
                </button>
              </div>
            ) : (
              <div className="mx-auto grid max-w-6xl gap-10 px-6 py-10 lg:grid-cols-[1.1fr_1fr]">
                {/* 트레이 목록 */}
                <div>
                  <p className="mb-4 font-[family-name:var(--font-bolt-display)] text-sm uppercase text-[#111]/60">
                    담은 것 ({count})
                  </p>
                  <div className="flex flex-col gap-3">
                    {items.map((it) => (
                      <div
                        key={it.key}
                        className="flex items-center justify-between gap-3 border-[3px] border-[#111] bg-[#FFFCF2] p-4 shadow-[4px_4px_0_0_#111]"
                      >
                        <div className="min-w-0">
                          <p className="truncate font-bold text-[#111]">{it.name}</p>
                          <p className="text-sm text-[#111]/60">{won(it.price)}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex items-center border-[3px] border-[#111]">
                            <button
                              onClick={() => dec(it.key)}
                              aria-label="빼기"
                              className="grid size-8 place-items-center text-[#111] hover:bg-[#111] hover:text-[#FFFCF2]"
                            >
                              <Minus className="size-4" />
                            </button>
                            <span className="w-7 text-center font-bold text-[#111]">{it.qty}</span>
                            <button
                              onClick={() => inc(it.key)}
                              aria-label="더하기"
                              className="grid size-8 place-items-center text-[#111] hover:bg-[#111] hover:text-[#FFFCF2]"
                            >
                              <Plus className="size-4" />
                            </button>
                          </div>
                          <span className="w-16 text-right font-[family-name:var(--font-bolt-display)] text-[#111]">
                            {won(it.qty * it.price)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 픽업 정보 + 결제 */}
                <div className="flex flex-col gap-6">
                  <div className="border-[3px] border-[#111] bg-[#4CAF50] p-6 shadow-[6px_6px_0_0_#111]">
                    <p className="mb-4 font-[family-name:var(--font-bolt-display)] text-lg text-[#FFFCF2]">
                      픽업 정보
                    </p>
                    <div className="flex flex-col gap-3">
                      <BoltInput placeholder="이름" />
                      <BoltInput placeholder="연락처 010-0000-0000" />
                      <BoltInput placeholder="픽업 희망 시간 (예: 지금 / 30분 뒤)" />
                    </div>
                  </div>

                  <div className="border-[3px] border-[#111] bg-[#FFFCF2] p-6 shadow-[6px_6px_0_0_#111]">
                    <p className="mb-3 font-[family-name:var(--font-bolt-display)] text-sm uppercase text-[#111]/60">
                      결제 수단
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {PAYMENTS.map((p) => (
                        <button
                          key={p}
                          onClick={() => setPay(p)}
                          className={cn(
                            "border-[3px] border-[#111] px-4 py-2 text-sm font-bold transition-transform",
                            pay === p
                              ? "translate-x-0.5 translate-y-0.5 bg-[#2B4DFF] text-[#FFFCF2]"
                              : "bg-[#FFFCF2] text-[#111] shadow-[3px_3px_0_0_#111] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_0_#111]",
                          )}
                        >
                          {p}
                        </button>
                      ))}
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t-2 border-[#111] pt-4">
                      <span className="font-bold text-[#111]">합계</span>
                      <span className="font-[family-name:var(--font-bolt-display)] text-2xl text-[#111]">
                        {won(total)}
                      </span>
                    </div>
                    <button
                      onClick={() => setDone(true)}
                      className="mt-4 w-full border-[3px] border-[#111] bg-[#2B4DFF] py-3.5 font-bold text-[#FFFCF2] shadow-[4px_4px_0_0_#111] transition-transform hover:translate-x-1 hover:translate-y-1 hover:shadow-[1px_1px_0_0_#111]"
                    >
                      {won(total)} 결제하기
                    </button>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function BoltInput({ placeholder }: { placeholder: string }) {
  return (
    <input
      type="text"
      placeholder={placeholder}
      className="w-full border-[3px] border-[#111] bg-[#FFFCF2] px-4 py-2.5 text-sm font-medium text-[#111] outline-none placeholder:text-[#111]/40 focus:bg-[#FFE01B]/40"
    />
  );
}
