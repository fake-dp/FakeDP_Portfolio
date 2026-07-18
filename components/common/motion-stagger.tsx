"use client";

import { Children, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { staggerContainer, revealVariants } from "@/lib/motion";

interface MotionStaggerProps {
  children: React.ReactNode;
  className?: string;
}

// 04-12-2 리스트 순차 등장. 각 직계 자식을 stagger 아이템으로 감싼다.
// whileInView 대신 수동 IntersectionObserver + 폴백 타이머 사용:
// 카카오톡 등 인앱 웹뷰에서 옵저버가 안 걸려 콘텐츠가 hidden으로 갇히는 문제 방지.
// reduced-motion이면 그대로 렌더(모션 제거).
export function MotionStagger({ children, className }: MotionStaggerProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let io: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            setShown(true);
            io?.disconnect();
          }
        },
        { threshold: 0.1, rootMargin: "0px 0px -8% 0px" },
      );
      io.observe(el);
    }

    // 폴백: 옵저버가 안 걸려도 일정 시간 후 무조건 표시(인앱 웹뷰 대비)
    const fallback = window.setTimeout(() => {
      setShown(true);
      io?.disconnect();
    }, 1200);

    return () => {
      io?.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={staggerContainer}
      initial="hidden"
      animate={shown ? "show" : "hidden"}
    >
      {Children.map(children, (child) => (
        <motion.div variants={revealVariants}>{child}</motion.div>
      ))}
    </motion.div>
  );
}
