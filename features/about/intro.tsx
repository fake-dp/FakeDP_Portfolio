import Image from "next/image";
import { Section } from "@/components/common/section";

// About 인트로/전제(03-3). 1인 웹 스튜디오 포지셔닝 톤. 텍스트 컬럼 max-w-prose.
export function AboutIntro() {
  return (
    <Section overline="ABOUT" title="브랜드의 첫인상을 설계합니다." titleAs="h1">
      <p className="max-w-prose text-body-lg text-neutral-600">
        웹사이트는 명함이 아니라, 잠들지 않는 첫 영업사원입니다. LAYER는 보기 좋은
        화면에서 멈추지 않고, 방문한 사람이 문의·예약·구매까지 이르도록 흐름을 설계합니다.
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
