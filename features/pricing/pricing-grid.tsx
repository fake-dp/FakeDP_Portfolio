import { PricingCard } from "@/components/common/pricing-card";
import { MotionStagger } from "@/components/common/motion-stagger";
import { pricing } from "@/content/pricing";

// 3티어 그리드(03-8A). 데스크톱 3열. featured(Business)는 카드 내부에서 강조.
export function PricingGrid() {
  return (
    <MotionStagger className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {pricing.map((tier) => (
        <PricingCard key={tier.type} tier={tier} />
      ))}
    </MotionStagger>
  );
}
