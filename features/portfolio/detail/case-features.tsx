import { Check } from "lucide-react";

// 상세 블록 2: 주요 기능. 반응형은 모든 케이스 공통 완료 항목이라 뒤에 붙인다.
export function CaseFeatures({ features }: { features: string[] }) {
  const items = [...features, "반응형 · 데스크톱·태블릿·모바일 대응"];
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-overline uppercase text-neutral-500">주요 기능</h2>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {items.map((f) => (
          <li key={f} className="flex items-start gap-2 text-body text-neutral-700">
            <Check className="mt-1 size-4 shrink-0 text-neutral-400" strokeWidth={2} />
            <span>{f}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
