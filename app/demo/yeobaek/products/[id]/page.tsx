import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ProductView } from "../../_components/product-view";
import { ProductCard } from "../../_components/product-card";
import { PRODUCTS, getProduct, relatedProducts } from "../../_components/products";

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const p = getProduct(id);
  if (!p) return {};
  return { title: `${p.name} — 여백 YEOBAEK`, description: p.desc, robots: { index: false } };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();

  const related = relatedProducts(product.id, product.category);

  return (
    <main className="mx-auto max-w-6xl px-5 py-10 md:px-6 md:py-14">
      <ProductView product={product} />

      {/* related */}
      <section className="mt-20 border-t border-[#E4DDD0] pt-14">
        <h2 className="mb-8 text-center font-[family-name:var(--font-yeobaek-serif)] text-2xl text-[#232019] md:text-3xl">
          함께 보면 좋은 물건
        </h2>
        <div className="grid grid-cols-2 gap-x-5 gap-y-9 lg:grid-cols-3">
          {related.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </section>
    </main>
  );
}
