import type { PortfolioCase } from "@/types/content";

// 포트폴리오 6종(S-3 정본). slug/category/contactType 100% 일치.
// MVP 더미: lighthouse·demoUrl 미포함 → 상세에서 해당 블록 미렌더/"준비 중"(#2/#3).
// 이미지는 경로만(실제 파일 전엔 회색 placeholder, ImageWithFallback 처리).
export const portfolio: PortfolioCase[] = [
  {
    slug: "hospital",
    title: "그린힐 정형외과",
    label: "병원",
    category: "hospital",
    contactType: "business",
    summary: "진료 안내와 예약 동선을 정리한 정형외과 홈페이지",
    thumbnail: "/portfolio/hospital-thumb.png",
    hero: "/portfolio/hospital-hero.png",
    intro:
      "개원을 준비하는 정형외과를 위한 홈페이지입니다. 환자가 진료 과목과 오시는 길을 빠르게 파악하고, 예약까지 자연스럽게 이어지도록 동선을 설계했습니다.",
    features: [
      "진료 과목·의료진 소개",
      "오시는 길·진료 시간 안내",
      "온라인 예약 문의 연결",
      "공지·건강 정보 섹션",
    ],
    designPoints: [
      {
        title: "신뢰를 주는 절제된 톤",
        body: "과한 장식 없이 여백과 타이포로 정돈해, 의료 서비스에 어울리는 차분한 신뢰감을 줍니다.",
      },
      {
        title: "예약으로 향하는 동선",
        body: "어느 페이지에서든 예약·문의로 갈 수 있게 CTA를 일관되게 배치했습니다.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
    responsive:
      "데스크톱·태블릿·모바일 모두 대응하며, 대기실에서 자주 보는 모바일 화면을 우선으로 다듬었습니다.",
  },
  {
    slug: "cafe",
    title: "브루 스탠드",
    label: "카페",
    category: "cafe",
    contactType: "business",
    summary: "브랜드 감성을 그대로 담은 스페셜티 카페 사이트",
    thumbnail: "/showcase.jpg",
    hero: "/demo/cafe/hero.jpg",
    intro:
      "오픈을 앞둔 스페셜티 카페의 온라인 공간입니다. 원두와 공간의 분위기를 사진과 여백으로 전하고, 방문으로 이어지도록 매장 정보를 강조했습니다.",
    features: [
      "브랜드 스토리·메뉴 소개",
      "매장 위치·영업 시간",
      "인스타그램 피드 연동",
      "이벤트·시즌 메뉴 섹션",
    ],
    designPoints: [
      {
        title: "사진이 주인공인 레이아웃",
        body: "UI 크롬을 뒤로 물리고 원두·공간 사진이 화면을 이끌게 구성했습니다.",
      },
      {
        title: "감성과 정보의 균형",
        body: "분위기만 강조하지 않고 위치·시간 같은 실용 정보를 또렷하게 전달합니다.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
    responsive:
      "모바일에서 사진이 시원하게 보이도록 비율과 여백을 조정했습니다. 데스크톱의 넓은 히어로가 모바일에선 세로로 자연스럽게 쌓입니다.",
    responsiveShots: ["/demo/cafe/shot-desktop.jpg", "/demo/cafe/shot-mobile.jpg"],
    demoUrl: "/demo/cafe",
  },
  {
    slug: "shop",
    title: "폼 스토어",
    label: "쇼핑몰",
    category: "shop",
    contactType: "custom",
    summary: "제품이 돋보이는 미니멀 커머스 프론트",
    thumbnail: "/portfolio/shop-thumb.png",
    hero: "/portfolio/shop-hero.png",
    intro:
      "소규모 브랜드를 위한 판매 중심 쇼핑몰입니다. 제품을 사고 싶게 만드는 상세 화면과, 장바구니·결제로 매끄럽게 이어지는 흐름을 설계했습니다.",
    features: [
      "상품 목록·필터",
      "제품 상세·옵션 선택",
      "장바구니·결제 연동 설계",
      "주문 완료 안내",
    ],
    designPoints: [
      {
        title: "제품에 집중시키는 화면",
        body: "무채색 배경 위에 제품 컬러가 살아나도록, 카드와 상세를 절제되게 구성했습니다.",
      },
      {
        title: "구매를 막지 않는 흐름",
        body: "선택부터 결제까지 단계를 줄여 이탈 지점을 최소화했습니다.",
      },
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Framer Motion",
      "Vercel",
    ],
    responsive:
      "모바일 구매 비중을 고려해 장바구니·결제 버튼을 엄지 영역에 배치했습니다.",
  },
  {
    slug: "ai-saas",
    title: "플로우 AI",
    label: "AI SaaS",
    category: "ai-saas",
    contactType: "custom",
    summary: "가치를 빠르게 증명하는 AI 서비스 랜딩·대시보드",
    thumbnail: "/portfolio/ai-saas-thumb.png",
    hero: "/portfolio/ai-saas-hero.png",
    intro:
      "초기 AI 서비스를 위한 제품 랜딩과 대시보드입니다. 무엇을 해결하는지 한 화면에서 전달하고, 가입에서 사용까지의 첫 경험을 매끄럽게 설계했습니다.",
    features: [
      "제품 가치·기능 소개",
      "요금제 구성",
      "가입·온보딩 흐름",
      "대시보드 레이아웃 설계",
    ],
    designPoints: [
      {
        title: "숫자로 말하는 신뢰",
        body: "성능·성과 지표를 시각 위계의 주인공으로 삼아, 과장 없이 설득합니다.",
      },
      {
        title: "SaaS 클리셰 배제",
        body: "흔한 보라 그라데이션 대신 무채색 강대비로 차별화된 톤을 잡았습니다.",
      },
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Framer Motion",
      "Vercel",
    ],
    responsive:
      "대시보드는 데스크톱을 기준으로 하되, 주요 지표는 모바일에서도 확인 가능하게 재배치했습니다.",
  },
  {
    slug: "admin",
    title: "콘솔 어드민",
    label: "관리자",
    category: "admin",
    contactType: "custom",
    summary: "데이터를 한눈에 관리하는 내부용 어드민",
    thumbnail: "/portfolio/admin-thumb.png",
    hero: "/portfolio/admin-hero.png",
    intro:
      "운영 데이터를 편하게 관리하기 위한 내부용 관리자 화면입니다. 목록·상세·폼을 일관된 구조로 정리하고, 상태와 권한을 명확히 드러냈습니다.",
    features: [
      "데이터 목록·검색·필터",
      "상세·수정 폼",
      "상태·권한 관리 설계",
      "핵심 지표 시각화",
    ],
    designPoints: [
      {
        title: "밀도와 가독성의 균형",
        body: "정보가 많아도 그리드와 라벨로 정돈해, 밀도를 신뢰감으로 바꿉니다.",
      },
      {
        title: "1px 보더로 만든 구조",
        body: "그림자 대신 얇은 보더로 영역을 구분해 깔끔하고 빠르게 읽힙니다.",
      },
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Recharts",
      "Vercel",
    ],
    responsive:
      "주로 데스크톱에서 쓰이지만, 좁은 화면에서도 표가 무너지지 않도록 처리했습니다.",
  },
  {
    slug: "landing",
    title: "런치 랜딩",
    label: "랜딩",
    category: "landing",
    contactType: "landing",
    summary: "전환에 집중한 신제품 캠페인 랜딩페이지",
    thumbnail: "/portfolio/landing-thumb.png",
    hero: "/portfolio/landing-hero.png",
    intro:
      "신제품 출시 캠페인을 위한 단일 랜딩페이지입니다. 핵심 메시지를 위에서 아래로 한 흐름으로 엮어, 방문자가 곧장 행동하도록 설계했습니다.",
    features: [
      "히어로·핵심 메시지",
      "기능·혜택 요약",
      "사회적 증거 섹션",
      "전환 CTA·문의 연결",
    ],
    designPoints: [
      {
        title: "하나의 목적, 하나의 흐름",
        body: "산만함을 걷어내고, 스크롤을 따라 자연스럽게 전환으로 향하게 했습니다.",
      },
      {
        title: "빠른 첫 화면",
        body: "위쪽 화면의 모션을 절제해 로딩을 빠르게, 첫인상을 또렷하게 잡았습니다.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
    responsive:
      "유입 다수가 모바일인 캠페인 특성상 모바일 화면을 먼저 다듬었습니다.",
  },
];

/** 대표 포트폴리오 3종(Home 노출용, 03-2). */
export const featuredPortfolio: PortfolioCase[] = portfolio.filter((c) =>
  ["hospital", "ai-saas", "cafe"].includes(c.slug),
);

/** slug로 케이스 조회. */
export function getCaseBySlug(slug: string): PortfolioCase | undefined {
  return portfolio.find((c) => c.slug === slug);
}

/** 이전/다음 케이스(03-6 PrevNext). 배열 순서 기반, 첫/마지막은 undefined. */
export function getAdjacentCases(slug: string): {
  prev?: PortfolioCase;
  next?: PortfolioCase;
} {
  const i = portfolio.findIndex((c) => c.slug === slug);
  if (i === -1) return {};
  return {
    prev: i > 0 ? portfolio[i - 1] : undefined,
    next: i < portfolio.length - 1 ? portfolio[i + 1] : undefined,
  };
}
