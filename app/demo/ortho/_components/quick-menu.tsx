"use client";

import { useEffect, useState } from "react";
import { Phone, CalendarDays, MessageCircle, ChevronUp } from "lucide-react";

// 한국 병원 사이트 특유의 우측 고정 퀵메뉴. 전화·예약·카톡·맨 위로.
export function QuickMenu() {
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
        className="group flex w-16 flex-col items-center gap-1 rounded-2xl bg-[#123B7A] px-2 py-3 text-white shadow-lg transition-colors hover:bg-[#1E63D6]"
      >
        <Phone className="size-5" />
        <span className="text-[11px] font-bold">전화</span>
      </a>
      <a
        href="#booking"
        className="flex w-16 flex-col items-center gap-1 rounded-2xl bg-[#1E63D6] px-2 py-3 text-white shadow-lg transition-colors hover:bg-[#1751B8]"
      >
        <CalendarDays className="size-5" />
        <span className="text-[11px] font-bold">예약</span>
      </a>
      <a
        href="#"
        className="flex w-16 flex-col items-center gap-1 rounded-2xl bg-[#FEE500] px-2 py-3 text-[#3C1E1E] shadow-lg transition-transform hover:-translate-y-0.5"
      >
        <MessageCircle className="size-5" />
        <span className="text-[11px] font-bold">카톡</span>
      </a>
      {show && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="맨 위로"
          className="flex w-16 flex-col items-center gap-1 rounded-2xl border border-[#E3ECF6] bg-white px-2 py-3 text-[#41506A] shadow-lg transition-colors hover:text-[#1E63D6]"
        >
          <ChevronUp className="size-5" />
          <span className="text-[11px] font-bold">TOP</span>
        </button>
      )}
    </div>
  );
}
