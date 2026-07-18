"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Minus, Plus, X, ShoppingBag, Check } from "lucide-react";
import { useShop } from "../_components/cart-provider";
import { FREE_SHIPPING, won } from "../_components/products";

const BASE = "/demo/yeobaek";

export default function CartPage() {
  const router = useRouter();
  const { lines, total, setQty, remove, clear, user } = useShop();
  const [code, setCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponMsg, setCouponMsg] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const shipping = total >= FREE_SHIPPING || total === 0 ? 0 : 3000;
  const payable = Math.max(0, total - discount) + shipping;

  const applyCoupon = () => {
    if (code.trim().toUpperCase() === "WELCOME") {
      setDiscount(Math.round(total * 0.1));
      setCouponMsg("웰컴 쿠폰 10% 할인이 적용되었어요.");
    } else {
      setDiscount(0);
      setCouponMsg("유효하지 않은 쿠폰 코드예요. (힌트: WELCOME)");
    }
  };

  const checkout = () => {
    if (!user) {
      router.push(`${BASE}/login`);
      return;
    }
    clear();
    setDone(true);
    window.scrollTo({ top: 0 });
  };

  if (done) {
    return (
      <main className="mx-auto flex max-w-xl flex-col items-center px-6 py-28 text-center">
        <div className="grid size-16 place-items-center rounded-full bg-[#A6603D] text-[#F6F3ED]">
          <Check className="size-8" />
        </div>
        <h1 className="mt-6 font-[family-name:var(--font-yeobaek-serif)] text-3xl text-[#232019]">
          주문이 완료되었어요
        </h1>
        <p className="mt-3 leading-relaxed text-[#5A5348]">
          {user?.name}님, 감사합니다. 주문 내역은 마이페이지에서 확인하실 수 있어요.
          <br />
          <span className="text-xs text-[#9A9284]">* 데모 화면으로 실제 결제·배송은 진행되지 않습니다.</span>
        </p>
        <div className="mt-8 flex gap-3">
          <Link
            href={`${BASE}/mypage`}
            className="border border-[#232019] px-6 py-3 text-sm text-[#232019] transition-colors hover:bg-[#EFEAE0]"
          >
            마이페이지
          </Link>
          <Link
            href={`${BASE}/shop`}
            className="bg-[#232019] px-6 py-3 text-sm text-[#F6F3ED] transition-colors hover:bg-[#3A342A]"
          >
            쇼핑 계속하기
          </Link>
        </div>
      </main>
    );
  }

  if (lines.length === 0) {
    return (
      <main className="mx-auto flex max-w-xl flex-col items-center px-6 py-28 text-center text-[#9A9284]">
        <ShoppingBag className="size-10" strokeWidth={1.2} />
        <h1 className="mt-5 font-[family-name:var(--font-yeobaek-serif)] text-2xl text-[#232019]">
          장바구니가 비어 있어요
        </h1>
        <p className="mt-2 text-sm">여백의 물건을 담아보세요.</p>
        <Link
          href={`${BASE}/shop`}
          className="mt-7 bg-[#232019] px-7 py-3 text-sm text-[#F6F3ED] transition-colors hover:bg-[#3A342A]"
        >
          쇼핑 계속하기
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-5 py-12 md:px-6 md:py-16">
      <h1 className="mb-10 font-[family-name:var(--font-yeobaek-serif)] text-3xl text-[#232019] md:text-4xl">
        장바구니
      </h1>

      <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
        {/* lines */}
        <ul className="divide-y divide-[#E4DDD0] border-y border-[#E4DDD0]">
          {lines.map((l) => (
            <li key={l.key} className="flex gap-4 py-6">
              <Link
                href={`${BASE}/products/${l.id}`}
                className="relative size-24 shrink-0 overflow-hidden rounded-md bg-[#ECE7DD]"
              >
                <Image src={l.image} alt={l.name} fill sizes="96px" className="object-cover" />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Link href={`${BASE}/products/${l.id}`} className="text-[#232019] hover:text-[#A6603D]">
                      {l.name}
                    </Link>
                    <p className="mt-1 text-xs text-[#9A9284]">색상 · {l.option}</p>
                  </div>
                  <button aria-label="삭제" onClick={() => remove(l.key)} className="text-[#B4AC9D] hover:text-[#A6603D]">
                    <X className="size-4" />
                  </button>
                </div>
                <div className="mt-auto flex items-center justify-between pt-3">
                  <div className="flex items-center rounded-md border border-[#E4DDD0]">
                    <button
                      aria-label="수량 감소"
                      onClick={() => setQty(l.key, l.qty - 1)}
                      className="grid size-8 place-items-center text-[#5A5348] hover:text-[#A6603D]"
                    >
                      <Minus className="size-3.5" />
                    </button>
                    <span className="w-8 text-center text-sm text-[#232019]">{l.qty}</span>
                    <button
                      aria-label="수량 증가"
                      onClick={() => setQty(l.key, l.qty + 1)}
                      className="grid size-8 place-items-center text-[#5A5348] hover:text-[#A6603D]"
                    >
                      <Plus className="size-3.5" />
                    </button>
                  </div>
                  <p className="font-medium text-[#232019]">{won(l.price * l.qty)}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        {/* summary */}
        <aside className="h-fit rounded-lg border border-[#E4DDD0] bg-[#F6F3ED] p-6 lg:sticky lg:top-24">
          <h2 className="mb-5 font-medium text-[#232019]">주문 요약</h2>

          {/* coupon */}
          <div className="mb-5">
            <div className="flex gap-2">
              <input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="쿠폰 코드"
                className="min-w-0 flex-1 rounded-md border border-[#E4DDD0] bg-[#FCFAF5] px-3 py-2.5 text-sm text-[#232019] outline-none placeholder:text-[#B4AC9D] focus:border-[#A6603D]"
              />
              <button
                onClick={applyCoupon}
                className="shrink-0 rounded-md border border-[#232019] px-4 text-sm text-[#232019] transition-colors hover:bg-[#EFEAE0]"
              >
                적용
              </button>
            </div>
            {couponMsg && (
              <p className={`mt-2 text-xs ${discount > 0 ? "text-[#A6603D]" : "text-[#B4726A]"}`}>
                {couponMsg}
              </p>
            )}
          </div>

          <dl className="space-y-3 border-t border-[#E4DDD0] pt-5 text-sm">
            <div className="flex justify-between text-[#5A5348]">
              <dt>상품금액</dt>
              <dd className="text-[#232019]">{won(total)}</dd>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-[#A6603D]">
                <dt>쿠폰 할인</dt>
                <dd>- {won(discount)}</dd>
              </div>
            )}
            <div className="flex justify-between text-[#5A5348]">
              <dt>배송비</dt>
              <dd className="text-[#232019]">{shipping === 0 ? "무료" : won(shipping)}</dd>
            </div>
          </dl>

          <div className="mt-5 flex items-center justify-between border-t border-[#232019] pt-5">
            <span className="text-[#232019]">총 결제금액</span>
            <span className="font-[family-name:var(--font-yeobaek-serif)] text-2xl text-[#232019]">
              {won(payable)}
            </span>
          </div>

          <button
            onClick={checkout}
            className="mt-6 w-full bg-[#232019] py-3.5 text-sm tracking-[0.05em] text-[#F6F3ED] transition-colors hover:bg-[#3A342A]"
          >
            {user ? "결제하기" : "로그인하고 결제"}
          </button>
          <Link
            href={`${BASE}/shop`}
            className="mt-3 block text-center text-sm text-[#7A7263] hover:text-[#A6603D]"
          >
            쇼핑 계속하기
          </Link>
        </aside>
      </div>
    </main>
  );
}
