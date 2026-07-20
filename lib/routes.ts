// SSOT S-2 라우트 정본(05-development-spec). 링크는 이 상수만 사용(하드코딩 금지).

export const ROUTES = {
  home: "/",
  about: "/about",
  services: "/services",
  portfolio: "/portfolio",
  portfolioCase: (slug: string) => `/portfolio/${slug}`,
  process: "/process",
  pricing: "/pricing",
  faq: "/faq",
  contact: "/contact",
  contactWithType: (type: string) => `/contact?type=${type}`,
  privacy: "/privacy",
} as const;

/** 전역 헤더 GNB 항목(S-2). Home/Contact는 로고·CTA로 별도 처리. */
export const NAV_ITEMS = [
  { label: "About", href: ROUTES.about },
  { label: "Services", href: ROUTES.services },
  { label: "Portfolio", href: ROUTES.portfolio },
  { label: "Process", href: ROUTES.process },
  { label: "Pricing", href: ROUTES.pricing },
  { label: "FAQ", href: ROUTES.faq },
] as const;
