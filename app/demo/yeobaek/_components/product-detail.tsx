"use client";

import { useState } from "react";
import Image from "next/image";
import { Minus, Plus, Check } from "lucide-react";
import { useCart } from "./cart-provider";
import { PRODUCTS, won } from "./products";

// 대표 상품(무드 세라믹 조명) 상세 — 옵션·수량 선택 후 담기.
const DETAIL_ID = "p6";

export function ProductDetail() {
  const { add } = useCart();
  const product = PRODUCTS.find((p) => p.id === DETAIL_ID)!;
  const [color, setColor] = useState(product.colors[0]);
  const [qty, setQty] = useState(1);

  return (
    <div className="grid items-center gap-10 md:grid-cols-2">
      <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-[#ECE7DD]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
        {product.badge && (
          <span className="absolute left-4 top-4 rounded-full bg-[#232019] px-3 py-1 text-[11px] font-medium tracking-wide text-[#F6F3ED]">
            {product.badge}
          </span>
        )}
      </div>

      <div>
        <p className="text-xs tracking-[0.3em] text-[#A6603D]">SIGNATURE</p>
        <h3 className="mt-3 font-[family-name:var(--font-yeobaek-serif)] text-3xl leading-snug text-[#232019] md:text-4xl">
          {product.name}
        </h3>
        <p className="mt-4 leading-relaxed text-[#5A5348]">{product.desc}</p>
        <p className="mt-6 font-[family-name:var(--font-yeobaek-serif)] text-2xl text-[#232019]">
          {won(product.price)}
        </p>

        {/* color */}
        <div className="mt-8">
          <p className="mb-2.5 text-sm text-[#5A5348]">
            색상 <span className="text-[#232019]">{color}</span>
          </p>
          <div className="flex gap-2">
            {product.colors.map((c) => {
              const active = c === color;
              return (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={`flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm transition-colors ${
                    active
                      ? "border-[#232019] bg-[#232019] text-[#F6F3ED]"
                      : "border-[#E4DDD0] text-[#5A5348] hover:border-[#C7BEAD]"
                  }`}
                >
                  {active && <Check className="size-3.5" />}
                  {c}
                </button>
              );
            })}
          </div>
        </div>

        {/* qty + add */}
        <div className="mt-8 flex items-stretch gap-3">
          <div className="flex items-center rounded-md border border-[#E4DDD0]">
            <button
              aria-label="수량 감소"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="grid size-11 place-items-center text-[#5A5348] hover:text-[#A6603D]"
            >
              <Minus className="size-4" />
            </button>
            <span className="w-10 text-center text-[#232019]">{qty}</span>
            <button
              aria-label="수량 증가"
              onClick={() => setQty((q) => q + 1)}
              className="grid size-11 place-items-center text-[#5A5348] hover:text-[#A6603D]"
            >
              <Plus className="size-4" />
            </button>
          </div>
          <button
            onClick={() =>
              add(
                {
                  id: product.id,
                  name: product.name,
                  price: product.price,
                  option: color,
                  image: product.image,
                },
                qty,
              )
            }
            className="flex-1 rounded-md bg-[#232019] text-sm tracking-[0.1em] text-[#F6F3ED] transition-colors hover:bg-[#3A342A]"
          >
            장바구니 담기 · {won(product.price * qty)}
          </button>
        </div>

        <ul className="mt-8 space-y-2 border-t border-[#E4DDD0] pt-6 text-sm text-[#5A5348]">
          <li>· 5만원 이상 무료배송 · 오후 2시 이전 주문 당일 출고</li>
          <li>· 파손 시 100% 새 상품 교환</li>
          <li>· 핸드메이드 특성상 미세한 색·크기 차이가 있을 수 있습니다</li>
        </ul>
      </div>
    </div>
  );
}
