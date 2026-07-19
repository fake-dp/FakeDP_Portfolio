import { Section } from "@/components/common/section";

// 5단 서사(03-3): 결과 → 기획 → 소통 → 개발 → 약속. 고객 입장(비즈니스 성과) 중심.
// 이력서·경력 타임라인·자격증 나열 금지.
const blocks = [
  {
    heading: "결과",
    body: "웹사이트는 24시간 일하는 영업사원입니다. 보기 좋은 화면을 넘어, 방문자가 문의하고 예약하며 구매까지 이어질 수 있도록 만드는 것이 목표입니다.",
  },
  {
    heading: "기획",
    body: "무엇을 담아야 할지 막막해도 괜찮습니다. 업종과 목표만 들려주시면 어떤 구성과 문구가 필요한지부터 함께 정리합니다. 준비된 자료가 없어도 시작할 수 있습니다.",
  },
  {
    heading: "소통",
    body: "기획부터 개발, 배포, 유지보수까지 직접 책임집니다. 담당자가 여러 번 바뀌지 않기 때문에 의사소통이 빠르고, 수정 사항도 신속하게 반영합니다.",
  },
  {
    heading: "개발",
    body: "단순한 홈페이지에서 멈추지 않습니다. 필요하다면 관리자 페이지, 예약 시스템, AI 기능, 자동화까지 함께 구축합니다.",
  },
  {
    heading: "약속",
    body: "오픈이 끝이 아닙니다. 수정, 운영, 기능 추가까지 함께하며 웹사이트가 시간이 지나도 계속 제 역할을 할 수 있도록 지원합니다.",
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
