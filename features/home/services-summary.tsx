import Link from "next/link";
import { Section } from "@/components/common/section";
import { Button } from "@/components/ui/button";
import { services } from "@/content/services";
import { ROUTES } from "@/lib/routes";

// 서비스 7종 압축(03-2). 칩으로 노출 + [서비스 전체 보기]. 각 칩 → /services#{id}.
export function ServicesSummary() {
  return (
    <Section
      overline="SERVICES"
      title="무엇이든, 목적에 맞게."
      description="랜딩부터 AI 서비스까지 — 필요한 형태로 만듭니다."
    >
      <div className="flex flex-wrap gap-3">
        {services.map((s) => (
          <Link
            key={s.id}
            href={`${ROUTES.services}#${s.id}`}
            className="rounded-full border border-border px-4 py-2 text-body-sm text-neutral-700 transition-colors hover:border-border-strong hover:text-neutral-900"
          >
            {s.name}
          </Link>
        ))}
      </div>
      <div className="mt-8">
        <Button asChild variant="outline">
          <Link href={ROUTES.services}>서비스 전체 보기</Link>
        </Button>
      </div>
    </Section>
  );
}
