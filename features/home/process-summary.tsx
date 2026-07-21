import Link from "next/link";
import { Section } from "@/components/common/section";
import { Button } from "@/components/ui/button";
import { process } from "@/content/process";
import { ROUTES } from "@/lib/routes";

// 제작 프로세스 6단계 압축(03-2). 번호+단계명 가로 스텝 + [프로세스 자세히].
export function ProcessSummary() {
  return (
    <Section
      overline="PROCESS"
      title="맡기면, 이렇게 진행됩니다."
      description="상담부터 배포까지 6단계."
    >
      <ol className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
        {process.map((step) => (
          <li key={step.no} className="flex flex-col gap-2">
            <span className="text-h3 tabular-nums text-neutral-500">
              {String(step.no).padStart(2, "0")}
            </span>
            <span className="text-h4 text-neutral-900">{step.name}</span>
            <span className="text-body-sm text-neutral-600">{step.does}</span>
          </li>
        ))}
      </ol>
      <div className="mt-10">
        <Button asChild variant="outline">
          <Link href={ROUTES.process}>프로세스 자세히</Link>
        </Button>
      </div>
    </Section>
  );
}
