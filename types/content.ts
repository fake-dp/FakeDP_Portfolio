// 05-7-1 콘텐츠 타입 정의. content/*.ts가 이 타입을 구현한다.
import type { ContactType } from "@/lib/contact-types";

/** 포트폴리오 필터 카테고리. 한 카테고리에 여러 케이스가 올 수 있다(fun 등). */
export type PortfolioCategory =
  | "hospital"
  | "beauty"
  | "education"
  | "cafe"
  | "shop"
  | "ai-saas"
  | "fitness"
  | "game"
  | "finance"
  | "toy";

export interface PortfolioCase {
  slug: string; // 라우팅용 고유 slug (/portfolio/[slug]). category와 분리(1:N 허용).
  title: string; // 케이스명
  label: string; // 유형 라벨(뱃지): 병원/카페...
  category: PortfolioCategory; // 필터 값
  contactType: ContactType; // ?type 매핑(S-3)
  summary: string; // 한 줄 요약
  thumbnail: string; // /portfolio/xxx-thumb.png (16:10)
  ogImage?: string;
  hero: string; // 대표 이미지
  intro: string; // 1. 소개
  features: string[]; // 2. 주요 기능
  designPoints: { title: string; body: string; image?: string }[]; // 3. 디자인 포인트
  stack: string[]; // 4. 기술스택 뱃지
  responsive: string; // 5. 반응형 설명
  responsiveShots?: string[]; // 3-디바이스 목업(선택)
  // 6. Lighthouse — 실측치만. 없으면 상세에서 블록 미렌더(가짜 수치 금지, #2).
  lighthouse?: {
    performance: number;
    accessibility: number;
    bestPractices: number;
    seo: number;
  };
  demoUrl?: string; // 7. 없으면 "준비 중" 비활성
  /** 준비 중(이미지 미완 등) → 목록·상세·사이트맵·통계에서 숨김. */
  draft?: boolean;
  /** 여러 개 툴을 묶은 스위트 케이스. 있으면 Live Demo 대신 인터랙티브 스위처. */
  tools?: {
    name: string;
    desc: string;
    url: string;
    shot: string; // 데스크톱
    mobileShot?: string; // 모바일
  }[];
}

export interface ServiceItem {
  id: string; // 앵커 id(S-5)
  name: string;
  desc: string;
  includes: string[];
  recommendedFor: string;
  caseSlug?: PortfolioCategory; // 케이스 있는 항목만
  contactType: ContactType;
}

export interface PricingTier {
  type: Extract<ContactType, "landing" | "business" | "custom">; // S-6
  name: string;
  target: string;
  includes: string[];
  priceLabel: string;
  ctaLabel: string;
  featured?: boolean;
}

export interface ProcessStep {
  no: number;
  name: string;
  does: string;
  clientPrep: string;
  output: string;
}

export interface FaqItem {
  q: string;
  a: string;
  defaultOpen?: boolean;
}

export interface ValueItem {
  icon: string; // lucide 아이콘 이름
  name: string;
  desc: string;
}
