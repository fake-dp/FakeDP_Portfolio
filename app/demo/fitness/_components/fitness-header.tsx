"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { label: "BRAND", href: "#brand" },
  { label: "PROGRAMS", href: "#programs" },
  { label: "CLASSES", href: "#classes" },
  { label: "MEMBERSHIP", href: "#membership" },
  { label: "TRAINERS", href: "#trainers" },
  { label: "MAGAZINE", href: "#magazine" },
  { label: "EVENT", href: "#event" },
  { label: "CENTER", href: "#center" },
];

export function FitnessHeader() {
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

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled || open
          ? "border-b border-white/10 bg-[#0B0B0D]/90 backdrop-blur-md"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          href="/demo/fitness"
          onClick={() => setOpen(false)}
          className="font-[family-name:var(--font-fitness)] text-2xl tracking-wide text-white"
        >
          FORGE
        </Link>

        <nav className="hidden items-center gap-5 md:flex lg:gap-7">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-[13px] font-bold tracking-wide text-white/70 transition-colors hover:text-[#C7F73E]"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <a
          href="#membership"
          className="hidden rounded-full bg-[#C7F73E] px-5 py-2 text-sm font-bold text-[#0B0B0D] transition-colors hover:bg-[#b4e62e] lg:inline-block"
        >
          체험 예약
        </a>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          className="text-white md:hidden"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#0B0B0D] md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col px-6 py-4">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="border-b border-white/10 py-4 font-[family-name:var(--font-fitness)] text-xl text-white"
              >
                {n.label}
              </a>
            ))}
            <a
              href="#membership"
              onClick={() => setOpen(false)}
              className="mt-4 rounded-full bg-[#C7F73E] py-3 text-center font-bold text-[#0B0B0D]"
            >
              체험 예약
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
