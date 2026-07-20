"use client";

import { useEffect, useRef } from "react";

interface MotionRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
}

// 04-12-2 스크롤 등장(fade+rise).
// 핵심 원칙: "기본은 보임". SSR·JS 실패·구형 브라우저에서도 콘텐츠가 반드시 보이도록,
// opacity:0은 JS가 확실히 실행될 때만(그리고 화면 밖 요소에만) 적용한다.
// - 상단(이미 보이는) 요소: 그대로 노출 → 깜빡임 없음
// - 화면 밖 요소: 숨겼다가 스크롤 진입 시 등장 + 1.2s 폴백(인앱 웹뷰 대비)
// - prefers-reduced-motion: 애니메이션 없이 그대로 노출
export function MotionReveal({
  children,
  className,
  delay = 0,
  y = 20,
  once = true,
}: MotionRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    // 마운트 시 이미 뷰포트 안이면 그대로 노출(상단 콘텐츠 깜빡임 방지)
    const rect = el.getBoundingClientRect();
    const inViewNow = rect.top < window.innerHeight * 0.92 && rect.bottom > 0;
    if (inViewNow) return;

    const ease = "cubic-bezier(0.22, 1, 0.36, 1)";
    el.style.opacity = "0";
    el.style.transform = `translateY(${y}px)`;
    el.style.transition = `opacity 0.55s ${ease} ${delay}s, transform 0.55s ${ease} ${delay}s`;
    el.style.willChange = "opacity, transform";

    let revealed = false;
    const show = () => {
      revealed = true;
      el.style.opacity = "1";
      el.style.transform = "none";
      if (once) io?.disconnect();
    };
    const hide = () => {
      if (once || !revealed) return;
      revealed = false;
      el.style.opacity = "0";
      el.style.transform = `translateY(${y}px)`;
    };

    let io: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) show();
          else hide();
        },
        { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
      );
      io.observe(el);
    } else {
      show();
    }

    // 폴백: 옵저버가 안 걸려도 무조건 표시
    const fallback = window.setTimeout(show, 1200);

    return () => {
      io?.disconnect();
      window.clearTimeout(fallback);
    };
  }, [delay, y, once]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
