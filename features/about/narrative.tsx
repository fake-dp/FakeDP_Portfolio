import { Section } from "@/components/common/section";

// 4단 성장 서사(03-3): 전제 → 전환 → 증명 → 약속. 반드시 상승으로 착지.
// 이력서·경력 타임라인·자격증 나열 금지.
const blocks = [
  {
    heading: "전제",
    body: "화려한 경력이나 대단한 이력을 앞세우지 않습니다. 지금 내세울 수 있는 건 완성된 과거가 아니라, 만들고 있는 현재입니다.",
  },
  {
    heading: "전환",
    body: "대신 매일 만듭니다. 어제보다 빠르게, 오늘보다 감각적으로. 실력은 선언이 아니라 반복으로 쌓인다고 믿습니다.",
  },
  {
    heading: "증명",
    body: "그 과정은 말이 아니라 결과로 남습니다. 포트폴리오의 작업들과 매일의 기록이, 성장하고 있다는 가장 정직한 증거입니다.",
  },
  {
    heading: "약속",
    body: "당신의 프로젝트도 그 기록의 일부가 됩니다. 내 것처럼 진심으로 만들 이유가, 저에게는 분명합니다.",
  },
];

export function AboutNarrative() {
  return (
    <Section overline="STORY" title="Fake에서 Real로.">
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
