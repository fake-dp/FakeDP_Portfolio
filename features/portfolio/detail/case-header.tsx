import { Badge } from "@/components/ui/badge";
import { ImageWithFallback } from "@/components/common/image-with-fallback";
import { DeviceMockup } from "@/components/common/device-mockup";
import { ProjectSwitcher } from "./project-switcher";
import type { PortfolioCase } from "@/types/content";

// 상세 블록 0: 케이스 헤더 — 유형 라벨 + 케이스명 + 요약 + 대표 비주얼.
// tools(스위트)면 웹/모바일 스위처, responsiveShots면 기기 목업, 그 외 대표 이미지.
export function CaseHeader({ c }: { c: PortfolioCase }) {
  const [desktop, mobile] = c.responsiveShots ?? [];

  return (
    <header className="flex flex-col gap-8">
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

      {c.tools ? (
        <ProjectSwitcher tools={c.tools} />
      ) : desktop && mobile ? (
        <DeviceMockup desktop={desktop} mobile={mobile} />
      ) : (
        <ImageWithFallback
          src={c.hero}
          alt={`${c.title} 대표 이미지`}
          label={c.label}
          sizes="(max-width: 1024px) 100vw, 1200px"
          className="aspect-[16/9] w-full rounded-2xl border border-border"
          priority
        />
      )}
    </header>
  );
}
