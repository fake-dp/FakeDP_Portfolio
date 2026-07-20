"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ShoppingBag, Search, Heart, User } from "lucide-react";
import { useCart } from "./cart-provider";

const BASE = "/demo/avec";
const NAV = [
  { label: "NEW", href: `${BASE}/shop` },
  { label: "아우터", href: `${BASE}/shop?cat=outer` },
  { label: "상의", href: `${BASE}/shop?cat=top` },
  { label: "하의", href: `${BASE}/shop?cat=bottom` },
  { label: "원피스", href: `${BASE}/shop?cat=dress` },
  { label: "LOOKBOOK", href: `${BASE}#lookbook` },
];

export function AvecHeader() {
  const { count, setOpen, wishlist, user } = useCart();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-40 border-b transition-colors ${scrolled ? "border-[#E7E3DB] bg-[#FAFAF8]/90 backdrop-blur" : "border-transparent bg-[#FAFAF8]"}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-6">
        <Link href={BASE} className="font-[family-name:var(--font-avec-display)] text-2xl font-medium tracking-[0.3em] text-[#1A1A17]">AVEC</Link>
        <nav className="hidden items-center gap-7 md:flex">
          {NAV.map((n) => (
            <Link key={n.label} href={n.href} className="text-xs font-medium tracking-[0.12em] text-[#4A463E] transition-colors hover:text-[#1A1A17]">{n.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-4 text-[#1A1A17]">
          <button aria-label="검색" className="hidden sm:block"><Search className="size-5" /></button>
          <Link href={`${BASE}/mypage`} aria-label="위시리스트" className="relative hidden sm:block">
            <Heart className="size-5" />
            {wishlist.length > 0 && <span className="absolute -right-2 -top-2 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#1A1A17] px-1 text-[10px] font-medium text-white">{wishlist.length}</span>}
          </Link>
          <Link href={user ? `${BASE}/mypage` : `${BASE}/login`} aria-label={user ? "마이페이지" : "로그인"}><User className="size-5" /></Link>
          <button aria-label="장바구니" onClick={() => setOpen(true)} className="relative">
            <ShoppingBag className="size-5" />
            {count > 0 && <span className="absolute -right-2 -top-2 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#1A1A17] px-1 text-[10px] font-medium text-white">{count}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}
