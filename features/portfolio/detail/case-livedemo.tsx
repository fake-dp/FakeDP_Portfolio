import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// 상세 블록 7: Live Demo. demoUrl 있으면 새 탭, 없으면 "준비 중" 비활성(붉은 에러 금지).
// 툴팁 등 세부는 Phase 6에서 마감.
export function CaseLiveDemo({ demoUrl }: { demoUrl?: string }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-overline uppercase text-neutral-500">Live Demo</h2>
      {demoUrl ? (
        <Button asChild variant="outline" className="w-fit">
          <a href={demoUrl} target="_blank" rel="noopener noreferrer">
            데모 열기
          </a>
        </Button>
      ) : (
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <Button variant="outline" disabled className="w-fit">
              데모 열기
            </Button>
            <Badge
              variant="secondary"
              className="rounded-full bg-warning-subtle font-medium text-warning-fg"
            >
              준비 중
            </Badge>
          </div>
          <p className="text-caption text-neutral-500">
            실제 데모는 순차 공개 예정입니다.
          </p>
        </div>
      )}
    </section>
  );
}
