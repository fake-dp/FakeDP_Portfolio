import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import type { PricingTier } from "@/types/content";

// 04-6-3 가격 카드. featured면 border-neutral-900 + "추천" caption 배지(컬러 배지·글로우 금지).
export function PricingCard({ tier }: { tier: PricingTier }) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6 rounded-card border p-8",
        tier.featured ? "border-neutral-900" : "border-border",
      )}
    >
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="text-overline uppercase text-neutral-500">{tier.name}</span>
          {tier.featured && (
            <span className="rounded-full border border-neutral-900 px-2.5 py-0.5 text-caption font-medium text-neutral-900">
              추천
            </span>
          )}
        </div>
        <p className="text-[32px] font-bold tracking-[-0.015em] text-neutral-900">
          {tier.priceLabel}
        </p>
        <p className="text-body-sm text-neutral-600">{tier.target}</p>
      </div>

      <ul className="flex flex-1 flex-col gap-3">
        {tier.includes.map((item) => (
          <li key={item} className="flex items-start gap-2 text-body-sm text-neutral-700">
            <Check className="mt-0.5 size-4 shrink-0 text-neutral-400" strokeWidth={2} />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <Button asChild variant={tier.featured ? "default" : "outline"} className="w-full">
        <Link href={ROUTES.contactWithType(tier.type)}>{tier.ctaLabel}</Link>
      </Button>
    </div>
  );
}
