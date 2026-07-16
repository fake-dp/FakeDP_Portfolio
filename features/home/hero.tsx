import Link from "next/link";
import { Container } from "@/components/common/container";
import { Button } from "@/components/ui/button";
import { DeviceMockup } from "@/components/common/device-mockup";
import { portfolio } from "@/content/portfolio";
import { ROUTES } from "@/lib/routes";

// Home Hero(03-2). 좌: 카피/CTA/증거, 우: 실제 데모 목업(결과물로 증명).
export function Hero() {
  const projectCount = portfolio.length;
  const fieldCount = new Set(portfolio.map((c) => c.category)).size;
  const stats = [
    { n: `${projectCount}+`, label: "프로젝트" },
    { n: `${fieldCount}`, label: "분야" },
    { n: "LIVE", label: "클릭되는 데모" },
  ];

  return (
    <section className="relative overflow-hidden">
      {/* 은은한 배경: 상단 중앙 블루 글로우 + 미세 그리드 */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(55%_45%_at_70%_0%,rgba(37,99,235,0.07),transparent_70%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.5] [mask-image:radial-gradient(70%_60%_at_50%_20%,black,transparent)] [background-image:linear-gradient(to_right,rgba(17,17,17,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(17,17,17,0.035)_1px,transparent_1px)] [background-size:44px_44px]"
      />

      <Container className="grid items-center gap-14 py-20 lg:min-h-[calc(100vh-72px)] lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:py-16">
        {/* 좌: 카피 */}
        <div className="flex flex-col items-start gap-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-caption text-neutral-600">
            <span className="size-1.5 rounded-full bg-primary" />
            프리랜스 웹 개발 · 기획부터 배포까지
          </span>
          <h1 className="max-w-3xl text-balance text-[40px] font-bold leading-[1.12] tracking-[-0.03em] text-neutral-900 md:text-display">
            빠르고, 감각적인
            <br />
            웹사이트를 만듭니다.
          </h1>
          <p className="max-w-prose text-body-lg text-neutral-600">
            브랜드 홈페이지부터 AI 서비스까지. 사용자의 목적에 맞는 웹사이트를
            기획·디자인·개발해 드립니다.
          </p>
          <div className="mt-1 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href={ROUTES.portfolio}>포트폴리오 보기</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href={ROUTES.contact}>문의하기</Link>
            </Button>
          </div>
          {/* 증거 스트립 */}
          <dl className="mt-6 flex items-center gap-8 border-t border-border pt-6">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col gap-0.5">
                <dt className="text-[22px] font-bold tracking-tight text-neutral-900">
                  {s.n}
                </dt>
                <dd className="text-caption text-neutral-500">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* 우: 실제 데모 목업 (모바일에선 숨김 — 아래 섹션에서 충분히 노출) */}
        <div className="relative hidden lg:block">
          <DeviceMockup
            desktop="/portfolio/fitness-desktop-3.jpg"
            mobile="/portfolio/fitness-mobile-3.jpg"
          />
        </div>
      </Container>
    </section>
  );
}
