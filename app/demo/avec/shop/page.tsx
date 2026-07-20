import type { Metadata } from "next";
import { ProductGrid } from "../_components/product-grid";
import type { Cat } from "../_components/products";

export const metadata: Metadata = {
  title: "SHOP — AVEC",
  description: "아우터·상의·하의·원피스. 아베크의 데일리 미니멀 웨어 전체보기.",
  robots: { index: false },
};

const VALID: (Cat | "all")[] = ["all", "outer", "top", "bottom", "dress"];

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ cat?: string }> }) {
  const { cat } = await searchParams;
  const initial = VALID.includes(cat as Cat) ? (cat as Cat) : "all";
  return (
    <main className="mx-auto max-w-6xl px-5 py-12 md:px-6 md:py-16">
      <header className="mb-8">
        <h1 className="font-[family-name:var(--font-avec-display)] text-3xl tracking-[0.15em] text-[#1A1A17] md:text-4xl">SHOP</h1>
        <p className="mt-2 text-sm text-[#8A857C]">오래 곁에 둘 옷을 천천히 골라보세요.</p>
      </header>
      <ProductGrid initial={initial} />
    </main>
  );
}
