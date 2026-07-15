import Link from "next/link";
import { Container } from "@/components/common/container";
import { Button } from "@/components/ui/button";
import { getAdjacentCases } from "@/content/portfolio";
import { ROUTES } from "@/lib/routes";
import type { PortfolioCase } from "@/types/content";
import { CaseHeader } from "./case-header";
import { CaseIntro } from "./case-intro";
import { CaseFeatures } from "./case-features";
import { CaseDesign } from "./case-design";
import { CaseStack } from "./case-stack";
import { CaseLighthouse } from "./case-lighthouse";
import { CaseLiveDemo } from "./case-livedemo";
import { CaseTools } from "./case-tools";
import { CaseNav } from "./case-nav";

// 05-5-3 상세 조립(server). 7블록 고정 순서 + 하단 액션(8) + 이전/다음(9).
// Lighthouse(6)는 실측치 있을 때만 렌더(#2).
export function CaseDetail({ case: c }: { case: PortfolioCase }) {
  const { prev, next } = getAdjacentCases(c.slug);

  return (
    <Container className="py-16 md:py-24">
      <CaseHeader c={c} />

      <div className="mt-16 flex flex-col gap-16">
        <CaseIntro intro={c.intro} />
        <CaseFeatures features={c.features} />
        <CaseDesign designPoints={c.designPoints} />
        <CaseStack stack={c.stack} />
        <CaseLighthouse lighthouse={c.lighthouse} />
        {c.tools ? (
          <CaseTools tools={c.tools} />
        ) : (
          <CaseLiveDemo demoUrl={c.demoUrl} />
        )}
      </div>

      {/* 블록 8: 하단 액션(?type 매핑) */}
      <div className="mt-16 flex flex-col gap-3 sm:flex-row">
        <Button asChild size="lg">
          <Link href={ROUTES.contactWithType(c.contactType)}>이 유형으로 문의하기</Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href={ROUTES.portfolio}>다른 케이스 보기</Link>
        </Button>
      </div>

      <div className="mt-12">
        <CaseNav prev={prev} next={next} />
      </div>
    </Container>
  );
}
