"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";

const NAV = [
  { label: "병원 소개", href: "#about" },
  { label: "진료 안내", href: "#centers" },
  { label: "의료진", href: "#doctors" },
  { label: "시설 안내", href: "#facility" },
  { label: "오시는 길", href: "#location" },
];

export function OrthoHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E3ECF6] bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/demo/ortho" onClick={() => setOpen(false)} className="flex items-center gap-2">
          <span className="grid size-8 place-items-center rounded-lg bg-[#1E63D6] text-white">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden>
              <path d="M12 3v18M7 8v8M17 8v8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
          </span>
          <span className="text-lg font-black tracking-tight">세움 정형외과</span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-[15px] font-medium text-[#41506A] transition-colors hover:text-[#1E63D6]"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#booking"
            className="hidden rounded-lg bg-[#1E63D6] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1751B8] sm:inline-block"
          >
            온라인 예약
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
            className="text-[#16233B] lg:hidden"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-[#E3ECF6] bg-white lg:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col px-6 py-3">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="border-b border-[#EEF3F9] py-3.5 font-medium text-[#16233B]"
              >
                {n.label}
              </a>
            ))}
            <div className="mt-4 flex flex-col gap-2">
              <a
                href="#booking"
                onClick={() => setOpen(false)}
                className="rounded-lg bg-[#1E63D6] py-3 text-center font-bold text-white"
              >
                온라인 예약
              </a>
              <a
                href="tel:0212345678"
                className="flex items-center justify-center gap-2 rounded-lg border border-[#1E63D6] py-3 font-bold text-[#1E63D6]"
              >
                <Phone className="size-4" /> 02-1234-5678
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
