"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { label: "Menu", href: "#menu" },
  { label: "Beans", href: "#beans" },
  { label: "Reserve", href: "#reserve" },
  { label: "Location", href: "#location" },
];

// 히어로 위에선 투명 + 흰 글씨, 스크롤 시 크림 배경으로 전환. < md는 햄버거 → 드로어.
export function CafeHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const light = !scrolled && !open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled || open
          ? "border-b border-[#E3D9C8] bg-[#F7F3EC]/90 backdrop-blur-sm"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          href="/demo/cafe"
          onClick={() => setOpen(false)}
          className={cn(
            "font-serif text-xl tracking-[0.12em] transition-colors",
            light ? "text-[#F7F3EC]" : "text-[#2B2420]",
          )}
        >
          BREW STAND
        </Link>

        {/* 데스크톱 내비 */}
        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className={cn(
                "text-sm tracking-wide transition-colors",
                light
                  ? "text-[#F7F3EC]/80 hover:text-[#F7F3EC]"
                  : "text-[#5C5347] hover:text-[#8B5E3C]",
              )}
            >
              {n.label}
            </a>
          ))}
        </nav>

        {/* 데스크톱 CTA */}
        <a
          href="#reserve"
          className={cn(
            "hidden rounded-full border px-4 py-1.5 text-sm transition-colors md:inline-block",
            light
              ? "border-[#F7F3EC]/50 text-[#F7F3EC] hover:bg-[#F7F3EC] hover:text-[#2B2420]"
              : "border-[#8B5E3C] text-[#8B5E3C] hover:bg-[#8B5E3C] hover:text-[#F7F3EC]",
          )}
        >
          예약하기
        </a>

        {/* 모바일 햄버거 */}
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          className={cn(
            "md:hidden",
            light ? "text-[#F7F3EC]" : "text-[#2B2420]",
          )}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {/* 모바일 드로어 */}
      {open && (
        <div className="border-t border-[#E3D9C8] bg-[#F7F3EC] md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col px-6 py-4">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="border-b border-[#E3D9C8] py-4 font-serif text-xl text-[#2B2420]"
              >
                {n.label}
              </a>
            ))}
            <a
              href="#reserve"
              onClick={() => setOpen(false)}
              className="mt-4 rounded-full bg-[#8B5E3C] py-3 text-center text-[#F7F3EC]"
            >
              예약하기
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
