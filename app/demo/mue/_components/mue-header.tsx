"use client";

import { useEffect, useState } from "react";

const NAV = [
  { label: "시술 안내", href: "#menu" },
  { label: "디자이너", href: "#designers" },
  { label: "갤러리", href: "#gallery" },
  { label: "오시는 길", href: "#location" },
];

export function MueHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors ${
        scrolled ? "border-[#E4D9DC] bg-[#F6F0F1]/90 backdrop-blur" : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-6">
        <a
          href="#top"
          className="font-[family-name:var(--font-mue-serif)] text-3xl leading-none tracking-[0.2em] text-[#2A2224]"
        >
          MUÉ
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => (
            <a
              key={n.label}
              href={n.href}
              className="text-sm text-[#6E6266] transition-colors hover:text-[#7A5A6E]"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <a
          href="#booking"
          className="rounded-full bg-[#2A2224] px-5 py-2.5 text-sm tracking-wide text-white transition-colors hover:bg-[#3D3134]"
        >
          예약하기
        </a>
      </div>
    </header>
  );
}
