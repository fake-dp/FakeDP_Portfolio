import type { PortfolioCase } from "@/types/content";

// 상세 블록 3: 디자인 포인트.
export function CaseDesign({
  designPoints,
}: {
  designPoints: PortfolioCase["designPoints"];
}) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-overline uppercase text-neutral-500">디자인 포인트</h2>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {designPoints.map((d) => (
          <div
            key={d.title}
            className="flex flex-col gap-2 rounded-card border border-border p-6"
          >
            <h3 className="text-h4 text-neutral-900">{d.title}</h3>
            <p className="text-body-sm text-neutral-600">{d.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
