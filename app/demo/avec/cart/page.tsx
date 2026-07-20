"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X, ShoppingBag, Check } from "lucide-react";
import { useCart } from "../_components/cart-provider";
import { FREE_SHIP, won } from "../_components/products";

const BASE = "/demo/avec";

export default function CartPage() {
  const { lines, total, setQty, remove } = useCart();
  const [done, setDone] = useState(false);
  const shipping = total >= FREE_SHIP || total === 0 ? 0 : 3000;

  if (done) {
    return (
      <main className="mx-auto flex max-w-xl flex-col items-center px-6 py-28 text-center">
        <div className="grid size-16 place-items-center rounded-full bg-[#1A1A17] text-white"><Check className="size-8" /></div>
        <h1 className="mt-6 font-[family-name:var(--font-avec-display)] text-3xl tracking-[0.1em] text-[#1A1A17]">ORDER PLACED</h1>
        <p className="mt-3 text-sm leading-relaxed text-[#6B6558]">주문이 완료되었어요. 감사합니다.<br /><span className="text-xs text-[#A7A192]">* 데모 화면으로 실제 결제·배송은 진행되지 않습니다.</span></p>
        <Link href={`${BASE}/shop`} className="mt-8 bg-[#1A1A17] px-8 py-3.5 text-xs font-medium tracking-[0.1em] text-white transition-colors hover:bg-[#333]">CONTINUE SHOPPING</Link>
      </main>
    );
  }

  if (lines.length === 0) {
    return (
      <main className="mx-auto flex max-w-xl flex-col items-center px-6 py-28 text-center text-[#A7A192]">
        <ShoppingBag className="size-10" strokeWidth={1.2} />
        <h1 className="mt-5 font-[family-name:var(--font-avec-display)] text-2xl tracking-[0.1em] text-[#1A1A17]">YOUR BAG IS EMPTY</h1>
        <Link href={`${BASE}/shop`} className="mt-7 bg-[#1A1A17] px-7 py-3 text-xs font-medium tracking-[0.1em] text-white transition-colors hover:bg-[#333]">SHOP NOW</Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-5 py-12 md:px-6 md:py-16">
      <h1 className="mb-10 font-[family-name:var(--font-avec-display)] text-3xl tracking-[0.15em] text-[#1A1A17] md:text-4xl">SHOPPING BAG</h1>
      <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
        <ul className="divide-y divide-[#E7E3DB] border-y border-[#E7E3DB]">
          {lines.map((l) => (
            <li key={l.key} className="flex gap-4 py-6">
              <Link href={`${BASE}/products/${l.id}`} className="relative h-32 w-24 shrink-0 overflow-hidden bg-[#ECE8E0]">
                <Image src={l.image} alt={l.name} fill sizes="96px" className="object-cover" />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Link href={`${BASE}/products/${l.id}`} className="text-[#1A1A17] hover:underline">{l.name}</Link>
                    <p className="mt-1 text-xs text-[#A7A192]">{l.color} · {l.size}</p>
                  </div>
                  <button aria-label="삭제" onClick={() => remove(l.key)} className="text-[#B7B1A2] hover:text-[#1A1A17]"><X className="size-4" /></button>
                </div>
                <div className="mt-auto flex items-center justify-between pt-3">
                  <div className="flex items-center border border-[#E7E3DB]">
                    <button aria-label="감소" onClick={() => setQty(l.key, l.qty - 1)} className="grid size-8 place-items-center text-[#4A463E] hover:text-[#1A1A17]"><Minus className="size-3.5" /></button>
                    <span className="w-8 text-center text-sm">{l.qty}</span>
                    <button aria-label="증가" onClick={() => setQty(l.key, l.qty + 1)} className="grid size-8 place-items-center text-[#4A463E] hover:text-[#1A1A17]"><Plus className="size-3.5" /></button>
                  </div>
                  <p className="font-medium text-[#1A1A17]">{won(l.price * l.qty)}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="h-fit border border-[#E7E3DB] p-6 lg:sticky lg:top-24">
          <h2 className="mb-5 text-sm font-medium tracking-[0.1em] text-[#1A1A17]">ORDER SUMMARY</h2>
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between text-[#6B6558]"><dt>상품금액</dt><dd className="text-[#1A1A17]">{won(total)}</dd></div>
            <div className="flex justify-between text-[#6B6558]"><dt>배송비</dt><dd className="text-[#1A1A17]">{shipping === 0 ? "무료" : won(shipping)}</dd></div>
          </dl>
          <div className="mt-5 flex items-center justify-between border-t border-[#1A1A17] pt-5">
            <span className="text-[#1A1A17]">총 결제금액</span>
            <span className="text-xl font-medium text-[#1A1A17]">{won(total + shipping)}</span>
          </div>
          <button onClick={() => { setDone(true); window.scrollTo({ top: 0 }); }} className="mt-6 w-full bg-[#1A1A17] py-3.5 text-xs font-medium tracking-[0.1em] text-white transition-colors hover:bg-[#333]">CHECKOUT</button>
          <Link href={`${BASE}/shop`} className="mt-3 block text-center text-xs text-[#8A857C] hover:text-[#1A1A17]">쇼핑 계속하기</Link>
        </aside>
      </div>
    </main>
  );
}
