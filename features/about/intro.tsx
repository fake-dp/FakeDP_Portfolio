import Image from "next/image";
import { Section } from "@/components/common/section";

// About 인트로/전제(03-3). 자기비하 아닌 정직한 톤. 텍스트 컬럼 max-w-prose.
export function AboutIntro() {
  return (
    <Section overline="ABOUT" title="아직은 Fake라고 부릅니다." titleAs="h1">
      <p className="max-w-prose text-body-lg text-neutral-600">
        완성됐다고 말하기엔 이릅니다. 그래서 스스로를 아직 Fake라고 부릅니다.
        하지만 그 말에는 자조가 아니라, 매일 진짜가 되어간다는 약속이 담겨 있습니다.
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
