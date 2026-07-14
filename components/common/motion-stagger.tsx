"use client";

import { Children } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { staggerContainer, revealVariants, viewportOnce } from "@/lib/motion";

interface MotionStaggerProps {
  children: React.ReactNode;
  className?: string;
}

// 04-12-2 리스트 순차 등장. 각 직계 자식을 stagger 아이템으로 감싼다.
// reduced-motion이면 그대로 렌더(모션 제거).
export function MotionStagger({ children, className }: MotionStaggerProps) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
    >
      {Children.map(children, (child) => (
        <motion.div variants={revealVariants}>{child}</motion.div>
      ))}
    </motion.div>
  );
}
