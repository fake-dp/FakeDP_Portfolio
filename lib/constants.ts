// 전역 상수(05-3, 08-Phase1). 매직넘버 방지.

/** 고정 헤더 높이(px). 앵커 스크롤 오프셋 보정에 사용(04-5-3, 05-8-6). */
export const HEADER_HEIGHT = 72;

/** Tailwind 브레이크포인트(px) — 04-11. 참조/JS 분기용(스타일은 Tailwind가 관리). */
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;

/** 컨테이너 최대 폭(px) — 04-5-1. */
export const CONTAINER_MAX_WIDTH = 1200;

/** 문의 폼 전송 타임아웃(ms) — 03-9-1, 05-8-2. */
export const CONTACT_TIMEOUT_MS = 15_000;
