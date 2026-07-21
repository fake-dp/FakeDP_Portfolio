import { LighthouseGauge } from "@/components/common/lighthouse-gauge";
import type { PortfolioCase } from "@/types/content";

// 상세 블록 6: Lighthouse.
// #2 핵심: 실측치(case.lighthouse)가 없으면 블록 자체를 렌더하지 않는다(가짜 수치 금지).
// 더미 6종은 lighthouse 미포함 → 이 블록은 나타나지 않는 게 정상.
export function CaseLighthouse({
  lighthouse,
}: {
  lighthouse: PortfolioCase["lighthouse"];
}) {
  if (!lighthouse) return null;

  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-overline uppercase text-neutral-500">Lighthouse</h2>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <LighthouseGauge label="Performance" score={lighthouse.performance} />
        <LighthouseGauge label="Accessibility" score={lighthouse.accessibility} />
        <LighthouseGauge label="Best Practices" score={lighthouse.bestPractices} />
        <LighthouseGauge label="SEO" score={lighthouse.seo} />
      </div>
    </section>
  );
}
