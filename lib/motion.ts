// 05-8-4 모션 프리셋. 04-12: fade+rise 1패턴, 절제. 글로우/무한 루프 금지.

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const revealVariants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE_OUT },
  },
} as const;

export const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
} as const;

export const viewportOnce = { once: true, amount: 0.3 } as const;
