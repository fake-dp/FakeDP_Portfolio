"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EASE_OUT } from "@/lib/motion";

interface MotionRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
}

// 04-12-2 스크롤 등장 래퍼(fade+rise). 서버 콘텐츠를 children으로 감싼다(SEO/LCP 보호).
// prefers-reduced-motion이면 모션 제거·즉시 표시(04-12-4).
export function MotionReveal({
  children,
  className,
  delay = 0,
  y = 20,
  once = true,
}: MotionRevealProps) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.3 }}
      transition={{ duration: 0.5, ease: EASE_OUT, delay }}
    >
      {children}
    </motion.div>
  );
}
