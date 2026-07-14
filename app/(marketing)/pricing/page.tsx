import { Section } from "@/components/common/section";
import { CtaBand } from "@/components/common/cta-band";
import { PricingGrid } from "@/features/pricing/pricing-grid";
import { ROUTES } from "@/lib/routes";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Pricing",
  description: "Landing / Business / Custom — 프로젝트 규모에 맞는 3티어 요금제.",
  path: "/pricing",
});

// Pricing(03-8A). 3티어 + 안내 + CtaBand. 가격은 안내용(#4 정직화 패스에서 실수치 검토).
export default function PricingPage() {
  return (
    <>
      <Section
        overline="PRICING"
        title="요금제"
        titleAs="h1"
        description="프로젝트 규모에 맞게 선택하세요. 가격은 안내용이며 상담 후 확정됩니다."
      >
        <PricingGrid />
      </Section>
      <CtaBand
        title="어디에 해당할지 모르겠다면 편하게 물어보세요."
        primary={{ label: "문의하기", href: ROUTES.contact }}
      />
    </>
  );
}
