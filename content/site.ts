// 사이트 메타·내비·채널(SSOT 미러, 05-3). Header/Footer가 참조.
// 채널 URL·이메일은 env(S-7)에서만. 하드코딩 금지.
import { ROUTES } from "@/lib/routes";

export const SITE = {
  name: "Fake DP",
  /** 브랜드 한 줄(00-1). ※정직화 패스에서 위치·표현 재검토 예정(#1). */
  brandLine: "가짜 개발자가 진짜 개발자가 되는 기록.",
  description:
    "브랜드 홈페이지부터 AI 서비스까지. 사용자의 목적에 맞는 웹사이트를 제작합니다.",
} as const;

/** 헤더 GNB(S-2). Home=로고, Contact=CTA로 별도. */
export const HEADER_NAV = [
  { label: "About", href: ROUTES.about },
  { label: "Services", href: ROUTES.services },
  { label: "Portfolio", href: ROUTES.portfolio },
  { label: "Process", href: ROUTES.process },
  { label: "Pricing", href: ROUTES.pricing },
  { label: "FAQ", href: ROUTES.faq },
] as const;

/** 푸터 사이트 링크(8페이지, 03-11-2). */
export const FOOTER_NAV = [
  { label: "Home", href: ROUTES.home },
  { label: "About", href: ROUTES.about },
  { label: "Services", href: ROUTES.services },
  { label: "Portfolio", href: ROUTES.portfolio },
  { label: "Process", href: ROUTES.process },
  { label: "Pricing", href: ROUTES.pricing },
  { label: "FAQ", href: ROUTES.faq },
  { label: "Contact", href: ROUTES.contact },
] as const;

/** 외부 채널(env S-7). 값 없으면 빈 문자열 → 컴포넌트에서 노출 여부 판단. */
export const CHANNELS = {
  openKakao: process.env.NEXT_PUBLIC_OPENKAKAO_URL ?? "",
  threads: process.env.NEXT_PUBLIC_THREADS_URL ?? "",
  github: process.env.NEXT_PUBLIC_GITHUB_URL ?? "",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
} as const;
