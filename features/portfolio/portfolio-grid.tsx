import Link from "next/link";
import { CaseCard } from "@/components/common/case-card";
import { MotionStagger } from "@/components/common/motion-stagger";
import { Button } from "@/components/ui/button";
import { publishedPortfolio } from "@/content/portfolio";
import { ROUTES } from "@/lib/routes";
import type { PortfolioCase } from "@/types/content";

// Portfolio 목록 그리드(03-5). cases 미지정 시 공개 전체.
export function PortfolioGrid({ cases = publishedPortfolio }: { cases?: PortfolioCase[] }) {
  // 데이터 0개 방어. 막다른 화면 대신 문의 유도.
  if (cases.length === 0) {
    return (
      <div className="flex flex-col items-start gap-4 rounded-card border border-border p-8">
        <p className="text-body-lg text-neutral-600">
          포트폴리오를 준비 중입니다. 문의 주시면 참고 사례를 보내드릴게요.
        </p>
        <Button asChild>
          <Link href={ROUTES.contact}>문의하기</Link>
        </Button>
      </div>
    );
  }

  return (
    <MotionStagger className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {cases.map((c) => (
        <CaseCard key={c.slug} case={c} />
      ))}
    </MotionStagger>
  );
}
