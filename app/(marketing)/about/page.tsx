import { AboutIntro } from "@/features/about/intro";
import { AboutNarrative } from "@/features/about/narrative";
import { AboutValuesRecap } from "@/features/about/values-recap";
import { AboutTrust } from "@/features/about/trust";
import { CtaBand } from "@/components/common/cta-band";
import { ROUTES } from "@/lib/routes";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "About",
  description: "아직은 Fake, 하지만 매일 Real이 되어가는 개발자의 기록.",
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
        title="당신의 프로젝트도 이 기록에 더하고 싶습니다."
        primary={{ label: "문의하기", href: ROUTES.contact }}
        secondary={{ label: "포트폴리오 보기", href: ROUTES.portfolio }}
      />
    </>
  );
}
