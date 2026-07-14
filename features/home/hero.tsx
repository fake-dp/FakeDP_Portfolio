import Link from "next/link";
import { Container } from "@/components/common/container";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/lib/routes";

// Home Hero(03-2). 헤드라인이 곧 히어로 — 배경 장식 없음(04-13).
export function Hero() {
  return (
    <Container className="flex min-h-[calc(100vh-72px)] flex-col justify-center gap-6 py-24">
      <p className="text-overline uppercase text-neutral-500">FAKE DP</p>
      <h1 className="max-w-4xl text-balance text-[40px] font-bold leading-[1.15] tracking-[-0.03em] text-neutral-900 md:text-display">
        빠르고, 감각적인 웹사이트를 만듭니다.
      </h1>
      <p className="max-w-prose text-body-lg text-neutral-600">
        브랜드 홈페이지부터 AI 서비스까지. 사용자의 목적에 맞는 웹사이트를 제작합니다.
      </p>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <Button asChild size="lg">
          <Link href={ROUTES.portfolio}>포트폴리오 보기</Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href={ROUTES.contact}>문의하기</Link>
        </Button>
      </div>
    </Container>
  );
}
