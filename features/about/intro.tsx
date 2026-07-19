import Image from "next/image";
import { Section } from "@/components/common/section";

// About 인트로/전제(03-3). 1인 웹 스튜디오 포지셔닝 톤. 텍스트 컬럼 max-w-prose.
export function AboutIntro() {
  return (
    <Section overline="ABOUT" title="브랜드의 첫인상을 설계합니다." titleAs="h1">
      <p className="max-w-prose text-body-lg text-neutral-600">
        좋은 웹사이트는 브랜드가 건네는 첫 인사입니다. 어떤 업종이든 목표를 먼저
        이해하고, 흔한 템플릿이 아니라 그 브랜드에만 맞는 화면을 기획부터 개발까지 직접 만듭니다.
      </p>
      <div className="relative mt-10 overflow-hidden rounded-card border border-border">
        <Image
          src="/about/workspace-wide.jpg"
          alt="코드를 작성 중인 작업 공간"
          width={1216}
          height={896}
          sizes="(max-width: 1024px) 100vw, 1024px"
          className="aspect-[16/9] w-full object-cover"
          priority
        />
        {/* 하단 살짝 어둡게 — 다음 섹션과 자연스러운 연결 */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-neutral-900/15 to-transparent" />
      </div>
    </Section>
  );
}
