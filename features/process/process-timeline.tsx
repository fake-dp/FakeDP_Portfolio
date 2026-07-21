import { process } from "@/content/process";

// 6단계 프로세스(03-7). 모바일 세로 / 데스크톱 그리드. 번호 tabular-nums.
export function ProcessTimeline() {
  return (
    <ol className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
      {process.map((step) => (
        <li
          key={step.no}
          className="flex flex-col gap-3 rounded-card border border-border p-6 md:p-8"
        >
          <div className="flex items-baseline gap-3">
            <span className="text-h2 tabular-nums text-neutral-500">
              {String(step.no).padStart(2, "0")}
            </span>
            <h3 className="text-h4 text-neutral-900">{step.name}</h3>
          </div>
          <p className="text-body-sm text-neutral-600">{step.does}</p>
          <dl className="mt-2 flex flex-col gap-2 border-t border-border pt-4 text-body-sm">
            <div className="flex gap-2">
              <dt className="shrink-0 text-neutral-500">준비</dt>
              <dd className="text-neutral-700">{step.clientPrep}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="shrink-0 text-neutral-500">산출물</dt>
              <dd className="text-neutral-700">{step.output}</dd>
            </div>
          </dl>
        </li>
      ))}
    </ol>
  );
}
