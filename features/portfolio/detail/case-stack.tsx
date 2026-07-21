import { Badge } from "@/components/ui/badge";

// 상세 블록 4: 기술스택(무채색 배지, 04-8-5).
export function CaseStack({ stack }: { stack: string[] }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-overline uppercase text-neutral-500">기술스택</h2>
      <div className="flex flex-wrap gap-2">
        {stack.map((s) => (
          <Badge
            key={s}
            variant="secondary"
            className="rounded-full bg-neutral-100 font-medium text-neutral-700"
          >
            {s}
          </Badge>
        ))}
      </div>
    </section>
  );
}
