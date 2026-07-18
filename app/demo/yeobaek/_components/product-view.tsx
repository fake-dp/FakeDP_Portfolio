"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Minus, Plus, Check, Star, Heart, ChevronRight } from "lucide-react";
import { useShop } from "./cart-provider";
import { CATEGORY_LABEL, won, type Product } from "./products";

const BASE = "/demo/yeobaek";

const SAMPLE_REVIEWS = [
  { name: "김*은", rating: 5, date: "2026.06.28", body: "사진보다 실물이 훨씬 좋아요. 배송도 정성스럽게 포장되어 왔습니다." },
  { name: "이*아", rating: 5, date: "2026.06.15", body: "매일 손이 가는 물건이에요. 재구매 의사 100%입니다." },
  { name: "박*현", rating: 4, date: "2026.05.30", body: "품질 좋고 만족해요. 색이 화면과 아주 약간 달라 별 하나 뺐어요." },
];

type Tab = "detail" | "delivery" | "review";

export function ProductView({ product }: { product: Product }) {
  const router = useRouter();
  const { add, setOpen, wishlist, toggleWish } = useShop();
  const [color, setColor] = useState(product.colors[0]);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<Tab>("detail");
  const wished = wishlist.includes(product.id);

  const addToCart = () =>
    add(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        option: color,
        image: product.image,
      },
      qty,
    );

  const buyNow = () => {
    add(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        option: color,
        image: product.image,
      },
      qty,
    );
    setOpen(false);
    router.push(`${BASE}/cart`);
  };

  return (
    <div>
      {/* breadcrumb */}
      <nav className="mb-8 flex items-center gap-1.5 text-xs text-[#9A9284]">
        <Link href={BASE} className="hover:text-[#5A5348]">홈</Link>
        <ChevronRight className="size-3" />
        <Link href={`${BASE}/shop`} className="hover:text-[#5A5348]">전체상품</Link>
        <ChevronRight className="size-3" />
        <span className="text-[#5A5348]">{CATEGORY_LABEL[product.category]}</span>
      </nav>

      <div className="grid gap-10 md:grid-cols-2 md:gap-12">
        {/* gallery */}
        <div>
          <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-[#ECE7DD]">
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
            {product.badge && (
              <span className="absolute left-4 top-4 rounded-full bg-[#232019] px-3 py-1 text-[11px] font-medium tracking-wide text-[#F6F3ED]">
                {product.badge}
              </span>
            )}
          </div>
        </div>

        {/* buy box */}
        <div>
          <p className="text-xs tracking-[0.25em] text-[#A6603D]">
            {CATEGORY_LABEL[product.category].toUpperCase()}
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-yeobaek-serif)] text-3xl leading-snug text-[#232019] md:text-4xl">
            {product.name}
          </h1>
          <div className="mt-3 flex items-center gap-2 text-sm">
            <span className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`size-3.5 ${
                    i < Math.round(product.rating)
                      ? "fill-[#A6603D] text-[#A6603D]"
                      : "fill-[#E4DDD0] text-[#E4DDD0]"
                  }`}
                />
              ))}
            </span>
            <span className="text-[#232019]">{product.rating.toFixed(1)}</span>
            <span className="text-[#9A9284]">후기 {product.reviewCount}</span>
          </div>

          <p className="mt-6 font-[family-name:var(--font-yeobaek-serif)] text-3xl text-[#232019]">
            {won(product.price)}
          </p>
          <p className="mt-2 text-sm text-[#7A7263]">{product.desc}</p>

          {/* color */}
          <div className="mt-8">
            <p className="mb-2.5 text-sm text-[#5A5348]">
              색상 <span className="text-[#232019]">{color}</span>
            </p>
            <div className="flex flex-wrap gap-2">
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

          {/* qty */}
          <div className="mt-6 flex items-center gap-4">
            <span className="text-sm text-[#5A5348]">수량</span>
            <div className="flex items-center rounded-md border border-[#E4DDD0]">
              <button
                aria-label="수량 감소"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="grid size-10 place-items-center text-[#5A5348] hover:text-[#A6603D]"
              >
                <Minus className="size-4" />
              </button>
              <span className="w-10 text-center text-[#232019]">{qty}</span>
              <button
                aria-label="수량 증가"
                onClick={() => setQty((q) => q + 1)}
                className="grid size-10 place-items-center text-[#5A5348] hover:text-[#A6603D]"
              >
                <Plus className="size-4" />
              </button>
            </div>
          </div>

          {/* total */}
          <div className="mt-6 flex items-center justify-between border-t border-[#E4DDD0] pt-5">
            <span className="text-sm text-[#5A5348]">총 상품금액</span>
            <span className="font-[family-name:var(--font-yeobaek-serif)] text-2xl text-[#232019]">
              {won(product.price * qty)}
            </span>
          </div>

          {/* actions */}
          <div className="mt-5 flex gap-2.5">
            <button
              aria-label="찜하기"
              onClick={() => toggleWish(product.id)}
              className="grid w-14 shrink-0 place-items-center rounded-md border border-[#E4DDD0] transition-colors hover:border-[#C7BEAD]"
            >
              <Heart className={`size-5 ${wished ? "fill-[#A6603D] text-[#A6603D]" : "text-[#5A5348]"}`} />
            </button>
            <button
              onClick={addToCart}
              className="flex-1 rounded-md border border-[#232019] py-3.5 text-sm tracking-[0.05em] text-[#232019] transition-colors hover:bg-[#EFEAE0]"
            >
              장바구니
            </button>
            <button
              onClick={buyNow}
              className="flex-1 rounded-md bg-[#232019] py-3.5 text-sm tracking-[0.05em] text-[#F6F3ED] transition-colors hover:bg-[#3A342A]"
            >
              바로 구매
            </button>
          </div>

          <ul className="mt-7 space-y-1.5 rounded-md bg-[#EFEAE0] p-5 text-sm text-[#5A5348]">
            <li>· 5만원 이상 무료배송 · 오후 2시 이전 주문 당일 출고</li>
            <li>· 파손 시 100% 새 상품 교환</li>
            <li>· 핸드메이드 특성상 미세한 색·크기 차이가 있을 수 있습니다</li>
          </ul>
        </div>
      </div>

      {/* tabs */}
      <div className="mt-16">
        <div className="flex border-b border-[#E4DDD0] text-sm">
          {([
            ["detail", "상세정보"],
            ["delivery", "배송·교환"],
            ["review", `후기 (${product.reviewCount})`],
          ] as [Tab, string][]).map(([k, label]) => (
            <button
              key={k}
              onClick={() => setTab(k)}
              className={`-mb-px border-b-2 px-5 py-3 transition-colors ${
                tab === k
                  ? "border-[#232019] text-[#232019]"
                  : "border-transparent text-[#9A9284] hover:text-[#5A5348]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="py-8">
          {tab === "detail" && (
            <div className="max-w-2xl">
              <p className="leading-loose text-[#4A4438]">{product.story}</p>
              <table className="mt-8 w-full border-t border-[#232019] text-sm">
                <tbody>
                  {product.spec.map((s) => (
                    <tr key={s.label} className="border-b border-[#E4DDD0]">
                      <th className="w-32 bg-[#EFEAE0] px-4 py-3 text-left font-medium text-[#5A5348]">
                        {s.label}
                      </th>
                      <td className="px-4 py-3 text-[#4A4438]">{s.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === "delivery" && (
            <div className="max-w-2xl space-y-6 text-sm leading-relaxed text-[#4A4438]">
              <div>
                <h3 className="mb-2 font-medium text-[#232019]">배송 안내</h3>
                <p>· 5만원 이상 구매 시 무료배송 (미만 3,000원)<br />· 평일 오후 2시 이전 결제 건 당일 출고 · 평균 1~2일 소요</p>
              </div>
              <div>
                <h3 className="mb-2 font-medium text-[#232019]">교환 · 반품</h3>
                <p>· 수령 후 7일 이내 신청 가능<br />· 파손·오배송은 왕복 배송비 무료로 교환<br />· 단순 변심은 편도 배송비 고객 부담</p>
              </div>
            </div>
          )}

          {tab === "review" && (
            <div className="max-w-2xl">
              <div className="mb-6 flex items-center gap-3 rounded-md bg-[#EFEAE0] px-5 py-4">
                <span className="font-[family-name:var(--font-yeobaek-serif)] text-3xl text-[#232019]">
                  {product.rating.toFixed(1)}
                </span>
                <div>
                  <span className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`size-4 ${
                          i < Math.round(product.rating)
                            ? "fill-[#A6603D] text-[#A6603D]"
                            : "fill-[#E4DDD0] text-[#E4DDD0]"
                        }`}
                      />
                    ))}
                  </span>
                  <p className="mt-1 text-xs text-[#7A7263]">후기 {product.reviewCount}개</p>
                </div>
              </div>
              <ul className="divide-y divide-[#E4DDD0]">
                {SAMPLE_REVIEWS.map((r) => (
                  <li key={r.name} className="py-5">
                    <div className="flex items-center justify-between">
                      <span className="flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`size-3.5 ${
                              i < r.rating
                                ? "fill-[#A6603D] text-[#A6603D]"
                                : "fill-[#E4DDD0] text-[#E4DDD0]"
                            }`}
                          />
                        ))}
                      </span>
                      <span className="text-xs text-[#9A9284]">{r.date}</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#4A4438]">{r.body}</p>
                    <p className="mt-2 text-xs text-[#9A9284]">{r.name}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
