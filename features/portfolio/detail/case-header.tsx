import { Badge } from "@/components/ui/badge";
import { ImageWithFallback } from "@/components/common/image-with-fallback";
import type { PortfolioCase } from "@/types/content";

// 상세 블록 0: 케이스 헤더 — 유형 라벨 + 케이스명 + 요약 + 대표 이미지(placeholder).
export function CaseHeader({ c }: { c: PortfolioCase }) {
  return (
    <header className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <Badge
          variant="secondary"
          className="w-fit rounded-full bg-neutral-100 font-medium text-neutral-700"
        >
          {c.label}
        </Badge>
        <h1 className="text-[32px] font-bold tracking-[-0.025em] text-neutral-900 md:text-h1">
          {c.title}
        </h1>
        <p className="max-w-prose text-body-lg text-neutral-600">{c.summary}</p>
      </div>
      <ImageWithFallback
        src={c.hero}
        alt={`${c.title} 대표 이미지`}
        label={c.label}
        sizes="(max-width: 1024px) 100vw, 1200px"
        className="aspect-[16/9] w-full rounded-2xl border border-border"
        priority
      />
    </header>
  );
}
