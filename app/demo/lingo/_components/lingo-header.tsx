"use client";

import { useEffect, useState } from "react";

const NAV = [
  { label: "왜 링고", href: "#why" },
  { label: "커리큘럼", href: "#curriculum" },
  { label: "레벨 테스트", href: "#test" },
  { label: "강사진", href: "#teachers" },
  { label: "오시는 길", href: "#location" },
];

export function LingoHeader() {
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
        scrolled ? "border-[#ECE6DA] bg-[#FCFAF5]/90 backdrop-blur" : "border-transparent bg-[#FCFAF5]"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-6">
        <a href="#top" className="font-[family-name:var(--font-lingo-display)] text-2xl font-bold text-[#22283B]">
          Lingo<span className="text-[#EE6A4D]">.</span>
        </a>
        <nav className="hidden items-center gap-7 md:flex">
          {NAV.map((n) => (
            <a key={n.label} href={n.href} className="text-sm text-[#4A4F63] transition-colors hover:text-[#EE6A4D]">
              {n.label}
            </a>
          ))}
        </nav>
        <a
          href="#apply"
          className="rounded-full bg-[#EE6A4D] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#f27e63]"
        >
          무료 상담
        </a>
      </div>
    </header>
  );
}
