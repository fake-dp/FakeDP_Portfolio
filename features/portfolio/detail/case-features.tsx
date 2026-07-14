import { Check } from "lucide-react";

// 상세 블록 2: 주요 기능.
export function CaseFeatures({ features }: { features: string[] }) {
  return (
    <section className="flex flex-col gap-4">
      <p className="text-overline uppercase text-neutral-400">주요 기능</p>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-2 text-body text-neutral-700">
            <Check className="mt-1 size-4 shrink-0 text-neutral-400" strokeWidth={2} />
            <span>{f}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
