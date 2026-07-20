import { AboutIntro } from "@/features/about/intro";
import { AboutNarrative } from "@/features/about/narrative";
import { AboutValuesRecap } from "@/features/about/values-recap";
import { AboutTrust } from "@/features/about/trust";
import { CtaBand } from "@/components/common/cta-band";
import { ROUTES } from "@/lib/routes";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "About",
  description: "브랜드 홈페이지부터 커머스까지, 감각과 완성도로 웹사이트를 만드는 1인 웹 스튜디오 JH Foliopus.",
  path: "/about",
});

// About(03-3). 인트로 → 4단 서사 → 가치 재확인 → 신뢰 요소 → CtaBand.
export default function AboutPage() {
  return (
    <>
      <AboutIntro />
      <AboutNarrative />
      <AboutValuesRecap />
      <AboutTrust />
      <CtaBand
        title="당신의 브랜드도, 제대로 만들어 드리고 싶습니다."
        primary={{ label: "문의하기", href: ROUTES.contact }}
        secondary={{ label: "포트폴리오 보기", href: ROUTES.portfolio }}
      />
    </>
  );
}
