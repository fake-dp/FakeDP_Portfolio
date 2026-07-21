import type { PricingTier } from "@/types/content";

// 3티어(S-6). Landing/Business는 시작가(~부터) 표시, Custom은 상담 견적. Business 추천.
// 차이 축: 페이지 수 → 기능 범위 → 맞춤 정도. 실제 금액은 상담 후 확정.
export const pricing: PricingTier[] = [
  {
    type: "landing",
    name: "Landing",
    target: "단일 목적 페이지가 필요한 개인·마케터·초기 프로젝트",
    includes: [
      "단일 페이지 랜딩",
      "반응형",
      "기본 SEO",
      "문의·CTA 연결",
    ],
    priceLabel: "30만원~",
    ctaLabel: "이 플랜으로 문의하기",
  },
  {
    type: "business",
    name: "Business",
    target: "여러 페이지의 소개형 사이트가 필요한 기업·병원·카페",
    includes: [
      "다중 페이지(소개·서비스·문의)",
      "반응형",
      "SEO 기본",
      "콘텐츠 구조 설계",
      "기본 인터랙션",
    ],
    priceLabel: "60만원~",
    ctaLabel: "이 플랜으로 문의하기",
    featured: true,
  },
  {
    type: "custom",
    name: "Custom",
    target: "쇼핑몰·AI SaaS·관리자 등 기능이 포함되는 맞춤 프로젝트",
    includes: [
      "요구사항 기반 커스텀 개발",
      "기능 구현",
      "유지보수 협의(필요 시)",
    ],
    priceLabel: "상담 후 견적",
    ctaLabel: "상담 문의하기",
  },
];
