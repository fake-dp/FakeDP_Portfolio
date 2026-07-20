"use client";

import { Children, useEffect, useRef } from "react";

interface MotionStaggerProps {
  children: React.ReactNode;
  className?: string;
}

// 04-12-2 리스트 순차 등장. 각 직계 자식을 순차 fade+rise.
// 핵심 원칙: "기본은 보임"(MotionReveal과 동일). JS 실패·구형 브라우저에서도
// 콘텐츠가 반드시 보이도록, 화면 밖일 때만 JS로 숨겼다가 스크롤 진입 시 등장.
export function MotionStagger({ children, className }: MotionStaggerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const rect = el.getBoundingClientRect();
    const inViewNow = rect.top < window.innerHeight * 0.92 && rect.bottom > 0;
    if (inViewNow) return;

    const items = Array.from(el.children) as HTMLElement[];
    const ease = "cubic-bezier(0.22, 1, 0.36, 1)";
    items.forEach((it, i) => {
      it.style.opacity = "0";
      it.style.transform = "translateY(16px)";
      it.style.transition = `opacity 0.5s ${ease} ${i * 0.07}s, transform 0.5s ${ease} ${i * 0.07}s`;
      it.style.willChange = "opacity, transform";
    });

    const show = () => {
      items.forEach((it) => {
        it.style.opacity = "1";
        it.style.transform = "none";
      });
      io?.disconnect();
    };

    let io: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) show();
        },
        { threshold: 0.1, rootMargin: "0px 0px -8% 0px" },
      );
      io.observe(el);
    } else {
      show();
    }

    const fallback = window.setTimeout(show, 1200);

    return () => {
      io?.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {Children.map(children, (child) => (
        <div>{child}</div>
      ))}
    </div>
  );
}
