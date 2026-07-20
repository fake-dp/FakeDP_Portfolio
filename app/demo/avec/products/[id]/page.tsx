import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ProductView } from "../../_components/product-view";
import { PRODUCTS, getProduct, related } from "../../_components/products";

export const dynamicParams = false;
export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const p = getProduct(id);
  if (!p) return {};
  return { title: `${p.name} — AVEC`, description: p.desc, robots: { index: false } };
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();
  return (
    <main className="mx-auto max-w-6xl px-5 py-10 md:px-6 md:py-14">
      <ProductView product={product} relatedItems={related(product.id, product.category)} />
    </main>
  );
}
