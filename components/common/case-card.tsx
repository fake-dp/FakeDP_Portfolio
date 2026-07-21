import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ImageWithFallback } from "@/components/common/image-with-fallback";
import { ROUTES } from "@/lib/routes";
import type { PortfolioCase } from "@/types/content";

type CaseCardProps = {
  case: Pick<
    PortfolioCase,
    "slug" | "title" | "category" | "summary" | "thumbnail" | "label"
  >;
};

// 03-11-3 케이스 카드(Home 대표·Portfolio 목록 공용). 카드 전체가 링크.
// hover: 보더 강조 + 살짝 상승 + 얕은 그림자(04-6-2, CSS 트랜지션).
export function CaseCard({ case: c }: CaseCardProps) {
  return (
    <Link
      href={ROUTES.portfolioCase(c.slug)}
      className="group flex h-full flex-col overflow-hidden rounded-card border border-border bg-background transition-all duration-200 ease-out-soft hover:-translate-y-0.5 hover:border-border-strong hover:shadow-[0_8px_24px_-12px_rgba(17,17,17,0.10)]"
    >
      {/* 썸네일: 이미지 없거나 로드 실패 시 브랜드 블록 + 라벨(03-11-9). */}
      <ImageWithFallback
        src={c.thumbnail}
        alt={`${c.title} 미리보기`}
        label={c.label}
        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="aspect-[16/10] w-full"
      />
      {/* flex-1 로 내용 영역이 남는 높이를 채워 카드 하단이 항상 정렬됨(글자수 무관). */}
      <div className="flex flex-1 flex-col gap-2 p-6">
        <Badge
          variant="secondary"
          className="w-fit rounded-full bg-neutral-100 font-medium text-neutral-700"
        >
          {c.label}
        </Badge>
        <h2 className="text-h3 text-neutral-900">{c.title}</h2>
        <p className="text-body-sm text-neutral-600">{c.summary}</p>
      </div>
    </Link>
  );
}
