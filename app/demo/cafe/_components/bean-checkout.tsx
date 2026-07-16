"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Store, Truck, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type CartLine = { name: string; qty: number; price: number };

const PAYMENTS = [
  { key: "card", label: "신용/체크카드" },
  { key: "transfer", label: "계좌이체" },
  { key: "kakao", label: "카카오페이" },
];

// 게스트 체크아웃(로그인 없음). 카페 원두는 택배 기본, 매장 픽업 선택 가능.
// 배송비 근거: 3만원 이상 무료, 미만 3,000원. 픽업은 무료.
export function BeanCheckout({
  items,
  onClose,
  onComplete,
}: {
  items: CartLine[];
  onClose: () => void;
  onComplete: () => void;
}) {
  const [method, setMethod] = useState<"delivery" | "pickup">("delivery");
  const [pay, setPay] = useState("card");
  const [done, setDone] = useState(false);

  const subtotal = items.reduce((s, i) => s + i.qty * i.price, 0);
  const shipping = method === "delivery" ? (subtotal >= 30000 ? 0 : 3000) : 0;
  const total = subtotal + shipping;
  const count = items.reduce((s, i) => s + i.qty, 0);
  const won = (n: number) => `${n.toLocaleString("ko-KR")}원`;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex justify-end bg-[#2B2420]/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.aside
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "tween", duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-md flex-col bg-[#F7F3EC] shadow-2xl"
      >
        {/* 헤더 */}
        <div className="flex items-center justify-between border-b border-[#E3D9C8] px-6 py-4">
          <span className="font-serif text-lg text-[#2B2420]">
            {done ? "주문 완료" : "주문서"}
          </span>
          <button
            onClick={onClose}
            aria-label="닫기"
            className="text-[#8B5E3C] transition-colors hover:text-[#2B2420]"
          >
            <X className="size-5" />
          </button>
        </div>

        <AnimatePresence mode="wait">
          {done ? (
            <motion.div
              key="done"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center"
            >
              <span className="grid size-16 place-items-center rounded-full bg-[#8B5E3C] text-[#F7F3EC]">
                <Check className="size-8" />
              </span>
              <h3 className="font-serif text-2xl text-[#2B2420]">
                주문이 접수되었어요
              </h3>
              <p className="text-sm text-[#7A7060]">
                주문번호 <b className="text-[#2B2420]">BS-2026-0714</b>
                <br />
                {method === "delivery"
                  ? "택배로 2–3일 내 발송됩니다."
                  : "픽업 준비되면 문자로 알려드릴게요."}
              </p>
              <p className="mt-2 text-xs text-[#A2937B]">
                * 데모 화면입니다 — 실제 주문·결제는 이루어지지 않습니다.
              </p>
              <button
                onClick={() => {
                  onComplete();
                  onClose();
                }}
                className="mt-4 rounded-full bg-[#8B5E3C] px-6 py-2.5 text-sm text-[#F7F3EC] transition-colors hover:bg-[#6f4a2f]"
              >
                확인
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-1 flex-col overflow-y-auto"
            >
              <div className="flex-1 space-y-7 px-6 py-6">
                {/* 수령 방법 */}
                <section>
                  <p className="mb-3 text-sm font-medium text-[#5C5347]">수령 방법</p>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { key: "delivery", label: "택배 배송", icon: Truck },
                      { key: "pickup", label: "매장 픽업", icon: Store },
                    ].map((m) => {
                      const Icon = m.icon;
                      const on = method === m.key;
                      return (
                        <button
                          key={m.key}
                          onClick={() => setMethod(m.key as "delivery" | "pickup")}
                          className={cn(
                            "flex items-center justify-center gap-2 rounded-xl border py-3 text-sm transition-colors",
                            on
                              ? "border-[#8B5E3C] bg-[#8B5E3C] text-[#F7F3EC]"
                              : "border-[#E3D9C8] bg-white text-[#5C5347] hover:border-[#C9BBA5]",
                          )}
                        >
                          <Icon className="size-4" />
                          {m.label}
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* 주문자 정보 */}
                <section className="space-y-3">
                  <p className="text-sm font-medium text-[#5C5347]">
                    {method === "delivery" ? "받는 분" : "주문자"}
                  </p>
                  <Field label="이름" placeholder="홍길동" />
                  <Field label="연락처" placeholder="010-0000-0000" />
                  {method === "delivery" ? (
                    <Field label="주소" placeholder="서울시 성동구 …" />
                  ) : (
                    <Field label="픽업 희망 시간" placeholder="예) 오늘 오후 3시" />
                  )}
                </section>

                {/* 결제 수단 */}
                <section>
                  <p className="mb-3 text-sm font-medium text-[#5C5347]">결제 수단</p>
                  <div className="space-y-2">
                    {PAYMENTS.map((p) => (
                      <label
                        key={p.key}
                        className={cn(
                          "flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm transition-colors",
                          pay === p.key
                            ? "border-[#8B5E3C] bg-[#EFE7D8]"
                            : "border-[#E3D9C8] bg-white hover:border-[#C9BBA5]",
                        )}
                      >
                        <span
                          className={cn(
                            "grid size-4 place-items-center rounded-full border",
                            pay === p.key ? "border-[#8B5E3C]" : "border-[#C9BBA5]",
                          )}
                        >
                          {pay === p.key && (
                            <span className="size-2 rounded-full bg-[#8B5E3C]" />
                          )}
                        </span>
                        <input
                          type="radio"
                          name="pay"
                          className="sr-only"
                          checked={pay === p.key}
                          onChange={() => setPay(p.key)}
                        />
                        {p.label}
                      </label>
                    ))}
                  </div>
                </section>

                {/* 주문 요약 */}
                <section className="rounded-2xl border border-[#E3D9C8] bg-[#FBF8F2] p-5">
                  <p className="mb-3 text-sm font-medium text-[#5C5347]">
                    주문 요약 ({count}봉)
                  </p>
                  <ul className="space-y-2 text-sm">
                    {items.map((i) => (
                      <li key={i.name} className="flex justify-between text-[#5C5347]">
                        <span>
                          {i.name} <span className="text-[#A2937B]">× {i.qty}</span>
                        </span>
                        <span>{won(i.qty * i.price)}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 space-y-1 border-t border-[#E3D9C8] pt-3 text-sm">
                    <div className="flex justify-between text-[#7A7060]">
                      <span>상품 금액</span>
                      <span>{won(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-[#7A7060]">
                      <span>배송비</span>
                      <span>{shipping === 0 ? "무료" : won(shipping)}</span>
                    </div>
                    <div className="flex justify-between pt-1 font-serif text-lg text-[#2B2420]">
                      <span>합계</span>
                      <span>{won(total)}</span>
                    </div>
                  </div>
                </section>
              </div>

              {/* 결제 버튼 (고정) */}
              <div className="border-t border-[#E3D9C8] bg-[#F7F3EC] px-6 py-4">
                <button
                  onClick={() => setDone(true)}
                  className="w-full rounded-full bg-[#8B5E3C] py-3.5 text-sm font-medium text-[#F7F3EC] transition-colors hover:bg-[#6f4a2f]"
                >
                  {won(total)} 결제하기
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.aside>
    </motion.div>
  );
}

function Field({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs text-[#A2937B]">{label}</span>
      <input
        type="text"
        placeholder={placeholder}
        className="w-full rounded-xl border border-[#E3D9C8] bg-white px-4 py-2.5 text-sm text-[#2B2420] outline-none transition-colors placeholder:text-[#C9BBA5] focus:border-[#8B5E3C]"
      />
    </label>
  );
}
