import { cn } from "@/lib/utils";

// Lighthouse 단일 점수 게이지(04-8-5). 90+ success, 그 외 neutral-900. tabular-nums.
// ※ 실측치가 있을 때만 사용. 더미(수치 없음)는 상위에서 블록 자체를 렌더하지 않음(#2).
export function LighthouseGauge({ label, score }: { label: string; score: number }) {
  const good = score >= 90;
  return (
    <div className="flex flex-col items-center gap-1 rounded-card border border-border p-6">
      <span
        className={cn(
          "text-h1 tabular-nums",
          good ? "text-success" : "text-neutral-900",
        )}
      >
        {score}
      </span>
      <span className="text-caption text-neutral-500">{label}</span>
    </div>
  );
}
