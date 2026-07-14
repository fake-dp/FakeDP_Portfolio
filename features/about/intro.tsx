import { Section } from "@/components/common/section";

// About 인트로/전제(03-3). 자기비하 아닌 정직한 톤. 텍스트 컬럼 max-w-prose.
export function AboutIntro() {
  return (
    <Section overline="ABOUT" title="아직은 Fake라고 부릅니다." titleAs="h1">
      <p className="max-w-prose text-body-lg text-neutral-600">
        완성됐다고 말하기엔 이릅니다. 그래서 스스로를 아직 Fake라고 부릅니다.
        하지만 그 말에는 자조가 아니라, 매일 진짜가 되어간다는 약속이 담겨 있습니다.
      </p>
    </Section>
  );
}
