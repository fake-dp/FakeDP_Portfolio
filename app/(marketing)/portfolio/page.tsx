import { Section } from "@/components/common/section";
import { CtaBand } from "@/components/common/cta-band";
import { PortfolioFilter } from "@/features/portfolio/portfolio-filter";
import { ROUTES } from "@/lib/routes";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Portfolio",
  description:
    "병원 홈페이지·카페 홈페이지·쇼핑몰·AI 서비스·관리자·랜딩페이지 — 업종별 웹사이트 제작 사례.",
  path: "/portfolio",
});

// Portfolio 목록(03-5). 그리드 + CtaBand.
export default function PortfolioPage() {
  return (
    <>
      <Section
        overline="PORTFOLIO"
        title="포트폴리오"
        titleAs="h1"
        description="업종별로 이런 사이트를 만듭니다. 카드를 눌러 자세히 보세요."
      >
        <PortfolioFilter />
      </Section>
      <CtaBand
        title="이런 사이트가 필요하신가요?"
        primary={{ label: "문의하기", href: ROUTES.contact }}
      />
    </>
  );
}
