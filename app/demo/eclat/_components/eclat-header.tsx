"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { label: "시그니처", href: "#signature" },
  { label: "피부 진단", href: "#diagnosis" },
  { label: "대표원장", href: "#doctors" },
  { label: "오시는 길", href: "#location" },
];

export function EclatHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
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
        "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
        scrolled || open ? "border-b border-[#322A20] bg-[#16120E]/92 backdrop-blur" : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
        <Link
          href="/demo/eclat"
          onClick={() => setOpen(false)}
          className="font-[family-name:var(--font-eclat-serif)] text-2xl tracking-[0.35em] text-[#F2EBE0]"
        >
          ÉCLAT
        </Link>

        <nav className="hidden items-center gap-9 md:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-sm tracking-wide text-[#C3B8A6] transition-colors hover:text-[#C8A96B]"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <a
          href="#booking"
          className="hidden border border-[#C8A96B] px-5 py-2 text-sm tracking-wide text-[#C8A96B] transition-colors hover:bg-[#C8A96B] hover:text-[#16120E] md:inline-block"
        >
          상담 예약
        </a>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          className="text-[#F2EBE0] md:hidden"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#322A20] bg-[#16120E] md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col px-6 py-4">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="border-b border-[#2A231B] py-4 font-[family-name:var(--font-eclat-serif)] text-lg text-[#F2EBE0]"
              >
                {n.label}
              </a>
            ))}
            <a
              href="#booking"
              onClick={() => setOpen(false)}
              className="mt-4 border border-[#C8A96B] py-3 text-center text-[#C8A96B]"
            >
              상담 예약
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
