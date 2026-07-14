import Link from "next/link";
import { Section } from "@/components/common/section";
import { Button } from "@/components/ui/button";
import { CaseCard } from "@/components/common/case-card";
import { MotionStagger } from "@/components/common/motion-stagger";
import { featuredPortfolio } from "@/content/portfolio";
import { ROUTES } from "@/lib/routes";

// 대표 포트폴리오 3종(03-2). 공통 CaseCard 재사용.
export function FeaturedPortfolio() {
  return (
    <Section
      overline="PORTFOLIO"
      title="결과물로 증명합니다."
      description="업종별로 이런 사이트를 만듭니다."
    >
      <MotionStagger className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {featuredPortfolio.map((c) => (
          <CaseCard key={c.slug} case={c} />
        ))}
      </MotionStagger>
      <div className="mt-10">
        <Button asChild variant="outline">
          <Link href={ROUTES.portfolio}>포트폴리오 전체 보기</Link>
        </Button>
      </div>
    </Section>
  );
}
