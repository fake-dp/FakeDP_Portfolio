import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/common/container";
import { Button } from "@/components/ui/button";
import { publishedPortfolio } from "@/content/portfolio";
import { ROUTES } from "@/lib/routes";

// Home Hero(03-2). 다크 무드 배경 + 좌측 텍스트 오버레이.
export function Hero() {
  const projectCount = publishedPortfolio.length;
  const fieldCount = new Set(publishedPortfolio.map((c) => c.category)).size;
  const stats = [
    { n: `${projectCount}+`, label: "프로젝트" },
    { n: `${fieldCount}`, label: "분야" },
    { n: "LIVE", label: "클릭되는 데모" },
  ];

  return (
    <section className="relative isolate -mt-[72px] overflow-hidden bg-[#0B0B0D]">
      {/* 배경 이미지 */}
      <Image
        src="/home/hero-bg.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover object-center"
      />
      {/* 좌측 텍스트 가독성용 스크림(좌→우 어둡게) */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0B0B0D] via-[#0B0B0D]/85 to-transparent" />
      {/* 상단(헤더 영역) · 하단 살짝 어둡게 — 헤더 흰 글씨 가독성 확보 */}
      <div className="absolute inset-x-0 top-0 -z-10 h-32 bg-gradient-to-b from-[#0B0B0D]/90 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-t from-[#0B0B0D] to-transparent" />

      <Container className="flex min-h-screen flex-col items-start justify-center gap-6 pb-24 pt-[calc(72px+2rem)]">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-caption text-white/80 backdrop-blur-sm">
          <span className="size-1.5 rounded-full bg-primary" />
          프리랜스 웹 스튜디오 · 기획부터 배포까지
        </span>
        <h1 className="max-w-3xl text-balance text-[40px] font-bold leading-[1.12] tracking-[-0.03em] text-white md:text-display">
          감각적인 웹사이트를,
          <br />
          제대로 만듭니다.
        </h1>
        <p className="max-w-prose text-body-lg text-white/70">
          브랜드 홈페이지부터 커머스까지 — 보기 좋은 데서 그치지 않고,
          문의·예약·구매로 이어지는 사이트를 설계합니다.
        </p>
        <div className="mt-1 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link href={ROUTES.portfolio}>포트폴리오 보기</Link>
          </Button>
          <Link
            href={ROUTES.contact}
            className="inline-flex h-12 items-center justify-center rounded-lg border border-white/25 px-6 text-body font-medium text-white transition-colors hover:bg-white/10"
          >
            문의하기
          </Link>
        </div>
        {/* 증거 스트립 */}
        <dl className="mt-6 flex items-center gap-8 border-t border-white/15 pt-6">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col gap-0.5">
              <dt className="text-[22px] font-bold tracking-tight text-white">{s.n}</dt>
              <dd className="text-caption text-white/50">{s.label}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
