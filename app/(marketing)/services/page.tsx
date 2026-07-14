import { Section } from "@/components/common/section";
import { CtaBand } from "@/components/common/cta-band";
import { ServicesGrid } from "@/features/services/services-grid";
import { ROUTES } from "@/lib/routes";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Services",
  description:
    "랜딩페이지·기업 홈페이지·병원 홈페이지·카페 홈페이지·쇼핑몰·AI 서비스·관리자 페이지 제작. 목적에 맞는 웹사이트를 만듭니다.",
  path: "/services",
});

// Services(03-4). 7종 앵커 카드 + 하단 CtaBand.
export default function ServicesPage() {
  return (
    <>
      <Section
        overline="SERVICES"
        title="제작 가능한 서비스"
        titleAs="h1"
        description="필요한 형태를 골라보세요. 각 서비스는 문의로 바로 연결됩니다."
      >
        <ServicesGrid />
      </Section>
      <CtaBand
        title="내 프로젝트는 어디에 해당할까요?"
        primary={{ label: "문의하기", href: ROUTES.contact }}
        secondary={{ label: "요금제 보기", href: ROUTES.pricing }}
      />
    </>
  );
}
