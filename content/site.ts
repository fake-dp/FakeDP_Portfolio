// 사이트 메타·내비·채널(SSOT 미러, 05-3). Header/Footer가 참조.
// 채널 URL·이메일은 env(S-7)에서만. 하드코딩 금지.
import { ROUTES } from "@/lib/routes";

export const SITE = {
  name: "JH Foliopus",
  /** 브랜드 한 줄(00-1). */
  brandLine: "브랜드의 첫인상을 설계하는 1인 웹 스튜디오.",
  description:
    "브랜드 홈페이지부터 커머스·AI 서비스까지, 목적에 맞는 웹사이트를 기획·디자인·개발합니다.",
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

/**
 * 외부 채널. 공개용 URL이라 하드코딩(배포본 env 미등록이어도 항상 연결됨).
 * env가 있으면 env 우선(다른 값으로 덮어쓰기 가능). 이메일은 화면 비노출 유지(빈 값).
 */
export const CHANNELS = {
  openKakao: process.env.NEXT_PUBLIC_OPENKAKAO_URL || "https://open.kakao.com/o/sx1PJZgf",
  threads: process.env.NEXT_PUBLIC_THREADS_URL || "https://www.threads.com/@fakedp3470",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
} as const;
