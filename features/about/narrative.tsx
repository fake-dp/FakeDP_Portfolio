import { Section } from "@/components/common/section";

// 4단 서사(03-3): 관점 → 방식 → 기준 → 약속. 1인 웹 스튜디오 포지셔닝.
// 이력서·경력 타임라인·자격증 나열 금지.
const blocks = [
  {
    heading: "관점",
    body: "웹사이트의 목적은 예쁜 것이 아니라 움직이게 하는 것입니다. 문의·예약·구매로 이어지지 않는 화면은, 아무리 멋져도 절반만 완성된 것이라 생각합니다.",
  },
  {
    heading: "방식",
    body: "기획·디자인·개발·배포를 한 사람이 맡습니다. 대행사처럼 단계마다 흩어지지 않으니, 처음 그린 그림이 흐트러지지 않고 더 빠르게 완성됩니다.",
  },
  {
    heading: "기준",
    body: "느린 사이트, 깨지는 모바일, 어디서 본 듯한 템플릿은 만들지 않습니다. 여백·타이포·성능 같은 디테일이 브랜드의 신뢰를 만든다고 믿습니다.",
  },
  {
    heading: "약속",
    body: "당신의 브랜드를 제 것처럼 다룹니다. 배포로 끝내지 않고, 수정과 운영까지 오래 함께합니다.",
  },
];

export function AboutNarrative() {
  return (
    <Section overline="STORY" title="일하는 방식.">
      <div className="flex max-w-prose flex-col gap-10">
        {blocks.map((b) => (
          <div key={b.heading} className="flex flex-col gap-2">
            <span className="text-overline uppercase text-neutral-400">{b.heading}</span>
            <p className="text-body-lg text-neutral-700">{b.body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
