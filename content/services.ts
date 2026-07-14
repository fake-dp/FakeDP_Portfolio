import type { ServiceItem } from "@/types/content";

// 서비스 7종(S-5 앵커 id). contactType=S-4, caseSlug=케이스 있는 항목만.
// business(기업 홈페이지)는 케이스 없음 → 문의 CTA만(S-3 주).
export const services: ServiceItem[] = [
  {
    id: "landing",
    name: "랜딩페이지",
    desc: "하나의 목적에 집중한, 전환을 위한 단일 페이지.",
    includes: ["핵심 메시지 구성", "반응형", "기본 SEO", "문의·CTA 연결"],
    recommendedFor: "캠페인·신제품·이벤트를 빠르게 알려야 하는 분",
    caseSlug: "landing",
    contactType: "landing",
  },
  {
    id: "business",
    name: "기업 홈페이지",
    desc: "회사·서비스를 신뢰감 있게 소개하는 다중 페이지 사이트.",
    includes: ["소개·서비스·문의 구성", "반응형", "SEO 기본", "콘텐츠 구조 설계"],
    recommendedFor: "제대로 된 공식 홈페이지가 필요한 기업·팀",
    contactType: "business",
  },
  {
    id: "hospital",
    name: "병원 홈페이지",
    desc: "진료 안내와 예약 동선을 깔끔하게 정리한 병원용 사이트.",
    includes: ["진료·의료진 소개", "오시는 길·예약 안내", "반응형", "SEO"],
    recommendedFor: "개원을 준비하거나 홈페이지를 새로 하려는 원장님",
    caseSlug: "hospital",
    contactType: "business",
  },
  {
    id: "cafe",
    name: "카페 홈페이지",
    desc: "브랜드 감성이 그대로 전해지는 카페·매장 사이트.",
    includes: ["브랜드·메뉴 소개", "매장 정보·인스타 연동", "반응형", "SEO"],
    recommendedFor: "오픈을 앞두고 감성적인 온라인 공간이 필요한 사장님",
    caseSlug: "cafe",
    contactType: "business",
  },
  {
    id: "shop",
    name: "쇼핑몰",
    desc: "제품을 사고 싶게 만드는, 판매 중심의 커머스 화면.",
    includes: ["상품·상세 구성", "장바구니·결제 연동 설계", "반응형", "SEO"],
    recommendedFor: "제품은 있는데 제대로 된 판매 페이지가 없는 분",
    caseSlug: "shop",
    contactType: "custom",
  },
  {
    id: "ai-saas",
    name: "AI SaaS",
    desc: "서비스의 가치를 빠르게 증명하는 AI 제품 랜딩·대시보드.",
    includes: ["제품 소개·요금 구성", "가입·대시보드 설계", "반응형", "SEO"],
    recommendedFor: "MVP를 빠르게 세상에 내야 하는 AI 서비스 창업자",
    caseSlug: "ai-saas",
    contactType: "custom",
  },
  {
    id: "admin",
    name: "관리자 페이지",
    desc: "데이터를 한눈에 관리하는 내부용 어드민 화면.",
    includes: ["목록·상세·폼 구성", "권한·상태 관리 설계", "반응형", "데이터 시각화"],
    recommendedFor: "운영 데이터를 편하게 관리할 도구가 필요한 팀",
    caseSlug: "admin",
    contactType: "custom",
  },
];
