import { Section } from "@/components/common/section";
import { CtaBand } from "@/components/common/cta-band";
import { ProcessTimeline } from "@/features/process/process-timeline";
import { ROUTES } from "@/lib/routes";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Process",
  description: "상담부터 배포까지, 6단계로 투명하게 진행합니다.",
  path: "/process",
});

// Process(03-7). 6단계 + CtaBand.
export default function ProcessPage() {
  return (
    <>
      <Section
        overline="PROCESS"
        title="제작 프로세스"
        titleAs="h1"
        description="상담부터 배포까지, 이렇게 진행됩니다."
      >
        <ProcessTimeline />
      </Section>
      <CtaBand
        title="이렇게 진행됩니다. 시작해볼까요?"
        primary={{ label: "문의하기", href: ROUTES.contact }}
      />
    </>
  );
}
