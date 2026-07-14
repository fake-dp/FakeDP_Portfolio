import type { ValueItem } from "@/types/content";

// 핵심 가치 6종(03-2). icon = lucide-react 컴포넌트 이름. 담백 카피(04-2, 이모지 금지).
export const values: ValueItem[] = [
  {
    icon: "ShieldCheck",
    name: "신뢰감",
    desc: "과장 없는 정직한 소통과 명확한 프로세스로, 맡기기 전부터 안심되게.",
  },
  {
    icon: "Zap",
    name: "빠른 개발",
    desc: "필요한 범위를 정확히 잡아, 군더더기 없이 빠르게 완성합니다.",
  },
  {
    icon: "Palette",
    name: "감각적 UI",
    desc: "여백과 타이포로 다듬은, 흔하지 않은 고급스러운 화면.",
  },
  {
    icon: "Gauge",
    name: "성능",
    desc: "빠른 로딩과 부드러운 인터랙션. 느린 사이트는 만들지 않습니다.",
  },
  {
    icon: "MonitorSmartphone",
    name: "반응형",
    desc: "데스크톱·태블릿·모바일 어디서 봐도 깨지지 않는 레이아웃.",
  },
  {
    icon: "Wrench",
    name: "유지보수",
    desc: "배포 후에도 이어지는 관계. 수정과 운영을 함께 고민합니다.",
  },
];
