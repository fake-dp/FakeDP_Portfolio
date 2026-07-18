"use client";

import { useEffect, useRef, useState } from "react";

const STATS: { to: number; suffix?: string; plain?: boolean; label: string }[] = [
  { to: 2010, plain: true, label: "압구정 오픈" },
  { to: 250000, suffix: "+", label: "누적 시술" },
  { to: 94, suffix: "%", label: "재방문율" },
  { to: 98, suffix: "%", label: "고객 만족도" },
];

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let started = false;
    const cleanups: (() => void)[] = [];
    const run = () => {
      if (started) return;
      started = true;
      let raf = 0;
      let s = 0;
      const tick = (t: number) => {
        if (!s) s = t;
        const p = Math.min((t - s) / 1400, 1);
        setN(Math.round((1 - Math.pow(1 - p, 3)) * to));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
      cleanups.push(() => cancelAnimationFrame(raf));
    };
    let io: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (e) => e.some((x) => x.isIntersecting) && (run(), io?.disconnect()),
        { threshold: 0.4 },
      );
      io.observe(el);
    }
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

export function EclatStats() {
  return (
    <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
      {STATS.map((s) => (
        <div key={s.label} className="text-center">
          <p className="font-[family-name:var(--font-eclat-serif)] text-4xl text-[#C8A96B] md:text-5xl">
            {s.plain ? s.to : <Counter to={s.to} suffix={s.suffix} />}
          </p>
          <p className="mt-2 text-sm tracking-wide text-[#A99E8D]">{s.label}</p>
        </div>
      ))}
    </div>
  );
}
