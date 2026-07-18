"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

// 수치는 사이트 내용과 앞뒤가 맞게: 2019 오픈 / 싱글오리진 카탈로그 12종 /
// 매일 아침 로스팅(About) / 리뷰 섹션의 손님 평점 4.9.
const STATS: {
  to: number;
  label: string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  plain?: boolean;
}[] = [
  { to: 2019, label: "성수동 오픈", plain: true },
  { to: 12, label: "싱글 오리진", suffix: "종" },
  { to: 20, label: "매일 로스팅", suffix: "kg" },
  { to: 4.9, label: "손님 평점", decimals: 1 },
];

function Counter({
  to,
  decimals = 0,
  prefix = "",
  suffix = "",
}: {
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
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
    let start = 0;
    const dur = 1400;
    const tick = (t: number) => {
      if (!start) start = t;
      const p = Math.min((t - start) / dur, 1);
      // ease-out
      const eased = 1 - Math.pow(1 - p, 3);
      setN(eased * to);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, fallback, to]);

  return (
    <span ref={ref}>
      {prefix}
      {n.toLocaleString("ko-KR", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
      {suffix}
    </span>
  );
}

export function CafeStats() {
  return (
    <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4">
      {STATS.map((s) => (
        <div key={s.label} className="flex flex-col items-center gap-2 text-center">
          <span className="font-serif text-4xl text-[#2B2420] md:text-5xl">
            {s.plain ? (
              s.to
            ) : (
              <Counter to={s.to} decimals={s.decimals} prefix={s.prefix} suffix={s.suffix} />
            )}
          </span>
          <span className="text-sm tracking-wide text-[#8B5E3C]">{s.label}</span>
        </div>
      ))}
    </div>
  );
}
