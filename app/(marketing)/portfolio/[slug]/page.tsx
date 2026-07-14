import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { portfolio, getCaseBySlug } from "@/content/portfolio";
import { CaseDetail } from "@/features/portfolio/detail/case-detail";
import { buildMetadata } from "@/lib/metadata";

// 6종만 SSG. 정의 외 slug → 404(05-4-4).
export const dynamicParams = false;

export function generateStaticParams() {
  return portfolio.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const c = getCaseBySlug(slug);
  if (!c) return {};
  return buildMetadata({
    title: `${c.title} · ${c.label} 포트폴리오`,
    description: c.summary,
    path: `/portfolio/${c.slug}`,
    ogImage: c.ogImage ?? c.thumbnail,
  });
}

export default async function PortfolioCasePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = getCaseBySlug(slug);
  if (!c) notFound();

  return <CaseDetail case={c} />;
}
