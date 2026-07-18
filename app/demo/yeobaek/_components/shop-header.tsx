"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ShoppingBag, User, Heart } from "lucide-react";
import { useShop } from "./cart-provider";

const BASE = "/demo/yeobaek";

const NAV = [
  { label: "전체상품", href: `${BASE}/shop` },
  { label: "테이블웨어", href: `${BASE}/shop?cat=tableware` },
  { label: "오브제", href: `${BASE}/shop?cat=object` },
  { label: "조명", href: `${BASE}/shop?cat=light` },
  { label: "브랜드", href: `${BASE}#story` },
];

export function ShopHeader() {
  const { count, setOpen, wishlist, user } = useShop();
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
        scrolled
          ? "border-[#E4DDD0] bg-[#F6F3ED]/90 backdrop-blur"
          : "border-transparent bg-[#F6F3ED]"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-6">
        <Link
          href={BASE}
          className="font-[family-name:var(--font-yeobaek-serif)] text-2xl tracking-[0.35em] text-[#232019]"
        >
          여백
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => (
            <Link
              key={n.label}
              href={n.href}
              className="text-sm text-[#5A5348] transition-colors hover:text-[#A6603D]"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4 text-[#232019]">
          <Link href={`${BASE}/mypage`} aria-label="찜한 상품" className="relative hidden sm:block">
            <Heart className="size-5" />
            {wishlist.length > 0 && (
              <span className="absolute -right-2 -top-2 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#A6603D] px-1 text-[10px] font-medium text-[#F6F3ED]">
                {wishlist.length}
              </span>
            )}
          </Link>
          <Link
            href={user ? `${BASE}/mypage` : `${BASE}/login`}
            aria-label={user ? "마이페이지" : "로그인"}
          >
            <User className="size-5" />
          </Link>
          <button aria-label="장바구니" onClick={() => setOpen(true)} className="relative">
            <ShoppingBag className="size-5" />
            {count > 0 && (
              <span className="absolute -right-2 -top-2 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#A6603D] px-1 text-[10px] font-medium text-[#F6F3ED]">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
