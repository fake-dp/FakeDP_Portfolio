import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/common/container";
import { Button } from "@/components/ui/button";
import { ImageWithFallback } from "@/components/common/image-with-fallback";
import { MotionReveal } from "@/components/common/motion-reveal";
import { ROUTES } from "@/lib/routes";

// Home Hero(03-2). 헤드라인 + CTA + 실제 작업(카페 데모) 쇼케이스.
export function Hero() {
  return (
    <Container className="flex flex-col gap-12 pb-16 pt-20 md:pb-24 md:pt-28">
      {/* 헤드라인 블록 (정적 — LCP 보호) */}
      <div className="flex max-w-4xl flex-col gap-6">
        <p className="text-overline uppercase text-neutral-500">FAKE DP</p>
        <h1 className="text-balance text-[40px] font-bold leading-[1.12] tracking-[-0.03em] text-neutral-900 md:text-display">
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
      </div>

      {/* 작업 쇼케이스 — 브라우저 프레임 안에 실제 카페 데모. 클릭 → 라이브 데모. */}
      <MotionReveal>
        <Link href="/demo/cafe" className="group block">
          <div className="overflow-hidden rounded-2xl border border-border bg-background shadow-[0_28px_70px_-28px_rgba(17,17,17,0.20)] transition-shadow duration-300 group-hover:shadow-[0_36px_80px_-24px_rgba(17,17,17,0.28)]">
            {/* 브라우저 크롬 */}
            <div className="flex items-center gap-2 border-b border-border bg-surface px-4 py-3">
              <span className="size-3 rounded-full bg-neutral-200" />
              <span className="size-3 rounded-full bg-neutral-200" />
              <span className="size-3 rounded-full bg-neutral-200" />
              <div className="ml-3 flex h-6 w-full max-w-xs items-center rounded-md bg-neutral-100 px-3">
                <span className="text-[11px] text-neutral-400">brew-stand.kr</span>
              </div>
            </div>
            {/* 실제 작업 스크린샷 */}
            <ImageWithFallback
              src="/showcase.jpg"
              alt="브루 스탠드 카페 웹사이트 — Fake DP 제작"
              label="작업 미리보기"
              sizes="(max-width: 1024px) 100vw, 1200px"
              className="aspect-[16/10] w-full"
              priority
            />
          </div>

          {/* 프로젝트 캡션 + 라이브 데모 링크 */}
          <div className="mt-4 flex items-center justify-between gap-4">
            <p className="text-body-sm text-neutral-500">
              최근 작업 — 브루 스탠드 · 스페셜티 카페
            </p>
            <span className="inline-flex items-center gap-1 text-body-sm font-medium text-primary transition-all group-hover:gap-2">
              라이브 데모 보기
              <ArrowRight className="size-4" strokeWidth={2} />
            </span>
          </div>
        </Link>
      </MotionReveal>
    </Container>
  );
}
