"use client";

import { useEffect, useState } from "react";
import { Phone, CalendarDays, MessageCircle, ChevronUp } from "lucide-react";

// 다크·골드 톤 우측 고정 퀵메뉴.
export function EclatQuick() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-2 md:flex">
      <a
        href="tel:0212345678"
        className="flex w-16 flex-col items-center gap-1 border border-[#3E3527] bg-[#1E1913] px-2 py-3 text-[#C8A96B] transition-colors hover:bg-[#C8A96B] hover:text-[#16120E]"
      >
        <Phone className="size-5" />
        <span className="text-[11px] tracking-wide">전화</span>
      </a>
      <a
        href="#booking"
        className="flex w-16 flex-col items-center gap-1 bg-[#C8A96B] px-2 py-3 text-[#16120E] transition-colors hover:bg-[#d8bd82]"
      >
        <CalendarDays className="size-5" />
        <span className="text-[11px] tracking-wide">상담</span>
      </a>
      <a
        href="#"
        className="flex w-16 flex-col items-center gap-1 bg-[#FEE500] px-2 py-3 text-[#3C1E1E] transition-transform hover:-translate-y-0.5"
      >
        <MessageCircle className="size-5" />
        <span className="text-[11px]">카톡</span>
      </a>
      {show && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="맨 위로"
          className="flex w-16 flex-col items-center gap-1 border border-[#3E3527] bg-[#1E1913] px-2 py-3 text-[#A99E8D] transition-colors hover:text-[#C8A96B]"
        >
          <ChevronUp className="size-5" />
          <span className="text-[11px]">TOP</span>
        </button>
      )}
    </div>
  );
}
