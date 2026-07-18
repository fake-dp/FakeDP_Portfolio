"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

const STATS = [
  { to: 2400, suffix: "+", label: "누적 회원" },
  { to: 32, suffix: "", label: "주간 클래스" },
  { to: 8, suffix: "", label: "전문 코치" },
  { to: 3, suffix: "", label: "지점" },
];

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [fallback, setFallback] = useState(false);
  const [n, setN] = useState(0);

  // 인앱 웹뷰(카카오톡 등)에서 IntersectionObserver가 안 걸려 카운트가 0에 멈추는 문제 방지
  useEffect(() => {
    const t = setTimeout(() => setFallback(true), 1200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!inView && !fallback) return;
    let raf = 0;
    let startTime = 0;
    const dur = 1400;
    const tick = (t: number) => {
      if (!startTime) startTime = t;
      const p = Math.min((t - startTime) / dur, 1);
      setN(Math.round(p * to));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, fallback, to]);

  return (
    <span ref={ref}>
      {n.toLocaleString("ko-KR")}
      {suffix}
    </span>
  );
}

export function Stats() {
  return (
    <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
      {STATS.map((s) => (
        <div key={s.label} className="flex flex-col gap-1">
          <span className="font-[family-name:var(--font-fitness)] text-5xl text-[#C7F73E] md:text-6xl">
            <Counter to={s.to} suffix={s.suffix} />
          </span>
          <span className="text-sm text-white/50">{s.label}</span>
        </div>
      ))}
    </div>
  );
}
