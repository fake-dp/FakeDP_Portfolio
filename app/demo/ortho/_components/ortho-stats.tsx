"use client";

import { useEffect, useRef, useState } from "react";

// 근거: 개원 2005(≈20년), 누적 진료·비수술 치료율·만족도(대표적 클리닉 성과 지표)
const STATS: { to: number; suffix?: string; plain?: boolean; label: string }[] = [
  { to: 2005, plain: true, label: "개원, 20년 진료 경험" },
  { to: 128000, suffix: "+", label: "누적 진료 건수" },
  { to: 92, suffix: "%", label: "비수술 치료 비율" },
  { to: 98, suffix: "%", label: "환자 만족도" },
];

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let started = false;
    const run = () => {
      if (started) return;
      started = true;
      let raf = 0;
      let s = 0;
      const dur = 1400;
      const tick = (t: number) => {
        if (!s) s = t;
        const p = Math.min((t - s) / dur, 1);
        setN(Math.round((1 - Math.pow(1 - p, 3)) * to));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
      cleanups.push(() => cancelAnimationFrame(raf));
    };
    const cleanups: (() => void)[] = [];
    let io: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (e) => {
          if (e.some((x) => x.isIntersecting)) {
            run();
            io?.disconnect();
          }
        },
        { threshold: 0.4 },
      );
      io.observe(el);
    }
    // 인앱 웹뷰 폴백
    const fb = window.setTimeout(run, 1200);
    return () => {
      io?.disconnect();
      window.clearTimeout(fb);
      cleanups.forEach((c) => c());
    };
  }, [to]);

  return (
    <span ref={ref}>
      {n.toLocaleString("ko-KR")}
      {suffix}
    </span>
  );
}

export function OrthoStats() {
  return (
    <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
      {STATS.map((s) => (
        <div key={s.label} className="text-center">
          <p className="text-3xl font-black text-[#1E63D6] md:text-4xl">
            {s.plain ? s.to : <Counter to={s.to} suffix={s.suffix} />}
          </p>
          <p className="mt-2 text-sm text-[#5B6B84]">{s.label}</p>
        </div>
      ))}
    </div>
  );
}
