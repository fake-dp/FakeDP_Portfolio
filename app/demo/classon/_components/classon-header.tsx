"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { GraduationCap, Search } from "lucide-react";
import { useEnroll } from "./enroll-provider";

const BASE = "/demo/classon";

export function ClassonHeader() {
  const { enrolled } = useEnroll();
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
        scrolled ? "border-[#ECECF3] bg-white/90 backdrop-blur" : "border-[#ECECF3] bg-white"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-6">
        <Link href={BASE} className="flex items-center gap-1.5 font-[family-name:var(--font-classon-display)] text-xl font-bold text-[#16161D]">
          <GraduationCap className="size-6 text-[#5B54E8]" />
          ClassOn
        </Link>

        <div className="hidden items-center gap-2 rounded-full bg-[#F0F0F7] px-4 py-2 text-sm text-[#8A8A99] md:flex md:w-80">
          <Search className="size-4" />
          <span>무엇을 배우고 싶으세요?</span>
        </div>

        <nav className="flex items-center gap-5 text-sm">
          <Link href={BASE} className="hidden text-[#4A4A57] transition-colors hover:text-[#5B54E8] sm:block">
            강의
          </Link>
          <Link href={`${BASE}/my`} className="relative text-[#4A4A57] transition-colors hover:text-[#5B54E8]">
            내 강의실
            {enrolled.length > 0 && (
              <span className="absolute -right-4 -top-2 grid h-4 min-w-[16px] place-items-center rounded-full bg-[#5B54E8] px-1 text-[10px] font-medium text-white">
                {enrolled.length}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}
