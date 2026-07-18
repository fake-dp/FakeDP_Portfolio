import type { Metadata } from "next";
import { ShopListing } from "../_components/shop-listing";
import type { Category } from "../_components/products";

export const metadata: Metadata = {
  title: "전체상품 — 여백 YEOBAEK",
  description: "테이블웨어·오브제·패브릭·조명. 여백의 리빙 컬렉션 전체보기.",
  robots: { index: false },
};

const VALID: (Category | "all")[] = ["all", "tableware", "object", "fabric", "light"];

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string }>;
}) {
  const { cat } = await searchParams;
  const initial = VALID.includes(cat as Category) ? (cat as Category) : "all";

  return (
    <main className="mx-auto max-w-6xl px-5 py-12 md:px-6 md:py-16">
      <header className="mb-10">
        <p className="text-sm tracking-[0.3em] text-[#A6603D]">SHOP</p>
        <h1 className="mt-3 font-[family-name:var(--font-yeobaek-serif)] text-4xl text-[#232019] md:text-5xl">
          전체상품
        </h1>
        <p className="mt-3 text-[#7A7263]">오래 곁에 둘 물건을 천천히 골라보세요.</p>
      </header>
      <ShopListing initial={initial} />
    </main>
  );
}
