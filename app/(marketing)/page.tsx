import { Hero } from "@/features/home/hero";
import { ValueGrid } from "@/features/home/value-grid";
import { ServicesSummary } from "@/features/home/services-summary";
import { FeaturedPortfolio } from "@/features/home/featured-portfolio";
import { MakerBand } from "@/features/home/maker-band";
import { ProcessSummary } from "@/features/home/process-summary";
import { CtaBand } from "@/components/common/cta-band";
import { ROUTES } from "@/lib/routes";

// Home(03-2). 섹션 순서 고정. 전부 server(모션은 Phase 5).
export default function HomePage() {
  return (
    <>
      <Hero />
      <ValueGrid />
      <ServicesSummary />
      <FeaturedPortfolio />
      <MakerBand />
      <ProcessSummary />
      <CtaBand
        title="프로젝트, 편하게 물어보세요."
        primary={{ label: "문의하기", href: ROUTES.contact }}
        secondary={{ label: "포트폴리오 보기", href: ROUTES.portfolio }}
      />
    </>
  );
}
