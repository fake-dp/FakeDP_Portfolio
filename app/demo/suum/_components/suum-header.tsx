"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { label: "클래스", href: "#classes" },
  { label: "시간표", href: "#schedule" },
  { label: "멤버십", href: "#membership" },
  { label: "오시는 길", href: "#visit" },
];

export function SuumHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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
        scrolled || open ? "border-b border-[#D9D4C8] bg-[#F2EFE9]/90 backdrop-blur-sm" : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-20 max-w-5xl items-center justify-between px-6">
        <Link
          href="/demo/suum"
          onClick={() => setOpen(false)}
          className="font-[family-name:var(--font-suum-serif)] text-2xl tracking-[0.35em] text-[#33302A]"
        >
          SUUM
        </Link>

        <nav className="hidden items-center gap-9 md:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-sm tracking-wide text-[#6B675E] transition-colors hover:text-[#78826A]"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <a
          href="#membership"
          className="hidden rounded-full border border-[#78826A] px-5 py-2 text-sm tracking-wide text-[#78826A] transition-colors hover:bg-[#78826A] hover:text-[#F2EFE9] md:inline-block"
        >
          첫 수업 예약
        </a>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          className="text-[#33302A] md:hidden"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#D9D4C8] bg-[#F2EFE9] md:hidden">
          <nav className="mx-auto flex max-w-5xl flex-col px-6 py-4">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="border-b border-[#E1DCD1] py-4 font-[family-name:var(--font-suum-serif)] text-lg text-[#33302A]"
              >
                {n.label}
              </a>
            ))}
            <a
              href="#membership"
              onClick={() => setOpen(false)}
              className="mt-4 rounded-full bg-[#78826A] py-3 text-center text-[#F2EFE9]"
            >
              첫 수업 예약
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
