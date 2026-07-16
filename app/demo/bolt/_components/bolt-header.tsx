"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const NAV = [
  { label: "MENU", href: "#menu" },
  { label: "BUILD", href: "#build" },
  { label: "SHOP", href: "#shop" },
  { label: "VISIT", href: "#visit" },
];

export function BoltHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-[#111] bg-[#FFE01B]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          href="/demo/bolt"
          onClick={() => setOpen(false)}
          className="font-[family-name:var(--font-bolt-display)] text-xl tracking-tight text-[#111]"
        >
          BOLT & BEAN
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-sm font-bold tracking-wide text-[#111] transition-colors hover:text-[#2B4DFF]"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <a
          href="#build"
          className="hidden border-[3px] border-[#111] bg-[#2B4DFF] px-4 py-2 text-sm font-bold text-[#FFFCF2] shadow-[3px_3px_0_0_#111] transition-transform hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_0_#111] md:block"
        >
          주문하기
        </a>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          className="text-[#111] md:hidden"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t-[3px] border-[#111] bg-[#FFE01B] md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col px-6 py-4">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="border-b-2 border-[#111]/20 py-4 font-[family-name:var(--font-bolt-display)] text-xl text-[#111]"
              >
                {n.label}
              </a>
            ))}
            <a
              href="#build"
              onClick={() => setOpen(false)}
              className="mt-4 border-[3px] border-[#111] bg-[#2B4DFF] py-3 text-center font-bold text-[#FFFCF2] shadow-[3px_3px_0_0_#111]"
            >
              주문하기
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
