"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/common/container";
import { MobileNav } from "./mobile-nav";
import { HEADER_NAV } from "@/content/site";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";

// 전역 헤더. sticky 72px, 스크롤 시 배경 투명→흰색+blur+보더(04-5-3).
// [문의하기] 상시 노출(전환 동선), < lg는 햄버거 → MobileNav.
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 홈은 다크 히어로 → 최상단에선 헤더를 흰 글씨로(스크롤하면 원래대로).
  const overHero = pathname === ROUTES.home && !scrolled;

  return (
    <header
      className={cn(
        "sticky top-0 z-50 h-[72px] transition-colors duration-200 ease-out-soft",
        scrolled
          ? "border-b border-border bg-background/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <Container className="flex h-full items-center justify-between">
        <Link
          href={ROUTES.home}
          className={cn(
            "text-[20px] font-bold tracking-[-0.02em] transition-colors",
            overHero ? "text-white" : "text-neutral-900",
          )}
        >
          JH Foliopus
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {HEADER_NAV.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-lg px-3 py-2 text-[15px] font-medium transition-colors",
                  overHero
                    ? active
                      ? "text-white"
                      : "text-white/70 hover:text-white"
                    : active
                      ? "text-neutral-900"
                      : "text-neutral-600 hover:text-neutral-900",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild size="sm">
            <Link href={ROUTES.contact}>문의하기</Link>
          </Button>
          <MobileNav light={overHero} />
        </div>
      </Container>
    </header>
  );
}
