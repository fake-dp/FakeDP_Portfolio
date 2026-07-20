"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { HEADER_NAV } from "@/content/site";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";

// 모바일/태블릿 내비(< lg). shadcn Sheet + 하단 고정 [문의하기](03-11-1).
export function MobileNav({ light = false }: { light?: boolean }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label="메뉴 열기"
          className={cn("lg:hidden", light && "text-white hover:bg-white/10 hover:text-white")}
        >
          <Menu className="size-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="flex w-full flex-col sm:max-w-sm">
        <SheetHeader className="text-left">
          <SheetTitle className="text-[20px] font-bold tracking-[-0.02em] text-neutral-900">
            JH Foliopus
          </SheetTitle>
        </SheetHeader>

        <nav className="mt-6 flex flex-1 flex-col gap-1">
          {HEADER_NAV.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-lg px-2 py-3 text-h4 transition-colors",
                  active
                    ? "text-neutral-900"
                    : "text-neutral-600 hover:text-neutral-900",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Button asChild size="lg" className="w-full">
          <Link href={ROUTES.contact} onClick={() => setOpen(false)}>
            문의하기
          </Link>
        </Button>
      </SheetContent>
    </Sheet>
  );
}
