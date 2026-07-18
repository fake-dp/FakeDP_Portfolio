"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";

const NAV = [
  { label: "정직한 약속", href: "#promise" },
  { label: "치아 자가진단", href: "#check" },
  { label: "진료 안내", href: "#care" },
  { label: "투명 진료비", href: "#cost" },
  { label: "오시는 길", href: "#location" },
];

export function DentalHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E4EBE9] bg-[#FBFAF6]/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/demo/dental" onClick={() => setOpen(false)} className="flex items-center gap-2">
          <span className="grid size-8 place-items-center rounded-xl bg-[#12B3A6] text-white">
            <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
              <path d="M12 3c-3 0-4 1.5-6 1.5S3 4 3 8c0 4 1.5 6 2.5 9 .6 1.8 1.2 3 2 3s1-1.5 1.5-3 .7-3 1-3 .5 1.5 1 3S13.7 20 14.5 20s1.4-1.2 2-3c1-3 2.5-5 2.5-9 0-4-1-4.5-3-4.5S15 3 12 3Z" />
            </svg>
          </span>
          <span className="text-lg font-extrabold">바른이 치과</span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-[15px] font-medium text-[#4A5957] transition-colors hover:text-[#0E9488]"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#booking"
            className="hidden rounded-full bg-[#12B3A6] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#0E9488] sm:inline-block"
          >
            진료 예약
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
            className="text-[#23302E] lg:hidden"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-[#E4EBE9] bg-[#FBFAF6] lg:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col px-6 py-3">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="border-b border-[#EAF0EE] py-3.5 font-medium"
              >
                {n.label}
              </a>
            ))}
            <div className="mt-4 flex flex-col gap-2">
              <a
                href="#booking"
                onClick={() => setOpen(false)}
                className="rounded-full bg-[#12B3A6] py-3 text-center font-bold text-white"
              >
                진료 예약
              </a>
              <a
                href="tel:029876543"
                className="flex items-center justify-center gap-2 rounded-full border border-[#12B3A6] py-3 font-bold text-[#0E9488]"
              >
                <Phone className="size-4" /> 02-987-6543
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
