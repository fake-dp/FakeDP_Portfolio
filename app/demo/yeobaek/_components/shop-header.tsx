"use client";

import { useEffect, useState } from "react";
import { ShoppingBag, Search, Menu } from "lucide-react";
import { useCart } from "./cart-provider";

const NAV = [
  { label: "신상품", href: "#shop" },
  { label: "테이블웨어", href: "#shop" },
  { label: "오브제", href: "#shop" },
  { label: "조명", href: "#detail" },
  { label: "브랜드", href: "#story" },
];

export function ShopHeader() {
  const { count, setOpen } = useCart();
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
        <button className="flex items-center gap-2 text-[#232019] md:hidden">
          <Menu className="size-5" />
        </button>

        <a
          href="#top"
          className="font-[family-name:var(--font-yeobaek-serif)] text-2xl tracking-[0.35em] text-[#232019]"
        >
          여백
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => (
            <a
              key={n.label}
              href={n.href}
              className="text-sm text-[#5A5348] transition-colors hover:text-[#A6603D]"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4 text-[#232019]">
          <button aria-label="검색" className="hidden md:block">
            <Search className="size-5" />
          </button>
          <button
            aria-label="장바구니"
            onClick={() => setOpen(true)}
            className="relative"
          >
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
