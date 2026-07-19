import Link from "next/link";
import {
  Rocket,
  Building2,
  Stethoscope,
  Coffee,
  ShoppingBag,
  Bot,
  LayoutDashboard,
  Check,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/lib/routes";
import { getCaseBySlug } from "@/content/portfolio";
import type { ServiceItem } from "@/types/content";

// 서비스 id → lucide 라인 아이콘(04-9: 배경 배지 없음, 단색).
const SERVICE_ICONS: Record<string, LucideIcon> = {
  landing: Rocket,
  business: Building2,
  hospital: Stethoscope,
  cafe: Coffee,
  shop: ShoppingBag,
  "ai-saas": Bot,
  admin: LayoutDashboard,
};

// 04-6-3 서비스 카드. 앵커 id=service.id(S-5). 관련 케이스 있으면 링크, 없으면 문의 CTA만.
export function ServiceCard({ service }: { service: ServiceItem }) {
  const Icon = SERVICE_ICONS[service.id] ?? Rocket;
  // 연결된 케이스가 draft(숨김)면 '관련 포트폴리오' 링크 미노출(404 방지).
  const linkedCase = service.caseSlug ? getCaseBySlug(service.caseSlug) : undefined;
  const showCaseLink = Boolean(linkedCase && !linkedCase.draft);

  return (
    <article
      id={service.id}
      className="flex flex-col gap-4 rounded-card border border-border p-6 md:p-8"
    >
      <Icon className="size-6 text-neutral-900" strokeWidth={1.5} />
      <div className="flex flex-col gap-2">
        <h3 className="text-h3 text-neutral-900">{service.name}</h3>
        <p className="text-body text-neutral-600">{service.desc}</p>
      </div>

      <ul className="flex flex-col gap-2">
        {service.includes.map((item) => (
          <li key={item} className="flex items-start gap-2 text-body-sm text-neutral-700">
            <Check className="mt-0.5 size-4 shrink-0 text-neutral-400" strokeWidth={2} />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <p className="text-caption text-neutral-500">이런 분께 추천 · {service.recommendedFor}</p>

      <div className="mt-auto flex flex-col gap-2 pt-2 sm:flex-row">
        <Button asChild size="sm">
          <Link href={ROUTES.contactWithType(service.contactType)}>이 서비스 문의하기</Link>
        </Button>
        {showCaseLink && service.caseSlug && (
          <Button asChild size="sm" variant="outline">
            <Link href={ROUTES.portfolioCase(service.caseSlug)}>관련 포트폴리오 보기</Link>
          </Button>
        )}
      </div>
    </article>
  );
}
