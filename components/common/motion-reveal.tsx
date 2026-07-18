"use client";

import { useEffect, useRef, useState } from "react";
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
// whileInView 대신 수동 IntersectionObserver + 폴백 타이머 사용:
// 카카오톡 등 인앱 웹뷰에서 옵저버가 안 걸려 아래 섹션이 opacity:0으로 갇혀
// 흰 화면으로 보이던 문제 방지(폴백으로 반드시 표시). reduced-motion이면 즉시 표시.
export function MotionReveal({
  children,
  className,
  delay = 0,
  y = 20,
  once = true,
}: MotionRevealProps) {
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
            if (once) io?.disconnect();
          } else if (!once) {
            setShown(false);
          }
        },
        { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
      );
      io.observe(el);
    }

    // 폴백: 옵저버가 미지원이거나 인앱 웹뷰에서 안 걸리면, 일정 시간 후 무조건 표시
    const fallback = window.setTimeout(() => {
      setShown(true);
      io?.disconnect();
    }, 1200);

    return () => {
      io?.disconnect();
      window.clearTimeout(fallback);
    };
  }, [once]);

  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y }}
      animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.5, ease: EASE_OUT, delay }}
    >
      {children}
    </motion.div>
  );
}
