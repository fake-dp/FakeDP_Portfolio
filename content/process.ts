import type { ProcessStep } from "@/types/content";

// 제작 프로세스 6단계(03-7). no/name/does/clientPrep/output.
export const process: ProcessStep[] = [
  {
    no: 1,
    name: "상담",
    does: "필요한 것과 목표를 듣고, 범위와 방향을 함께 잡습니다.",
    clientPrep: "참고 사이트, 원하는 느낌, 대략의 일정·예산",
    output: "요구사항 정리 · 범위 합의",
  },
  {
    no: 2,
    name: "기획",
    does: "페이지 구조와 필요한 기능을 정의하고 우선순위를 정합니다.",
    clientPrep: "담을 콘텐츠·문구 초안, 브랜드 자료",
    output: "페이지 구조 · 기능 정의서",
  },
  {
    no: 3,
    name: "디자인",
    does: "톤과 레이아웃을 잡아 시안을 만들고 함께 확정합니다.",
    clientPrep: "로고·이미지 등 브랜드 에셋, 시안 피드백",
    output: "디자인 시안 · 디자인 시스템",
  },
  {
    no: 4,
    name: "개발",
    does: "확정된 디자인을 반응형·고성능으로 구현합니다.",
    clientPrep: "최종 콘텐츠 전달, 중간 확인",
    output: "구현된 사이트(스테이징)",
  },
  {
    no: 5,
    name: "테스트",
    does: "반응형·성능·접근성을 여러 환경에서 점검합니다.",
    clientPrep: "실제 사용 시나리오 확인",
    output: "반응형·성능 QA 리포트",
  },
  {
    no: 6,
    name: "배포",
    does: "도메인을 연결하고 라이브로 올린 뒤 마무리를 돕습니다.",
    clientPrep: "도메인 정보(있으면)",
    output: "라이브 사이트 · 도메인 연결",
  },
];
