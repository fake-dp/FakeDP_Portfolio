import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/lib/routes";
import type { PortfolioCase } from "@/types/content";

// 상세 블록 9: 이전/다음 케이스(첫/마지막은 비활성, 05-4-4).
export function CaseNav({
  prev,
  next,
}: {
  prev?: PortfolioCase;
  next?: PortfolioCase;
}) {
  return (
    <nav className="flex items-center justify-between gap-4 border-t border-border pt-8">
      {prev ? (
        <Button asChild variant="ghost">
          <Link href={ROUTES.portfolioCase(prev.slug)}>
            <ArrowLeft className="size-4" strokeWidth={1.5} />
            {prev.title}
          </Link>
        </Button>
      ) : (
        <Button variant="ghost" disabled>
          <ArrowLeft className="size-4" strokeWidth={1.5} />
          이전
        </Button>
      )}
      {next ? (
        <Button asChild variant="ghost">
          <Link href={ROUTES.portfolioCase(next.slug)}>
            {next.title}
            <ArrowRight className="size-4" strokeWidth={1.5} />
          </Link>
        </Button>
      ) : (
        <Button variant="ghost" disabled>
          다음
          <ArrowRight className="size-4" strokeWidth={1.5} />
        </Button>
      )}
    </nav>
  );
}
