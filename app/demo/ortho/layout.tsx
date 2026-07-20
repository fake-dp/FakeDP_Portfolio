import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import { Phone, Clock, MapPin } from "lucide-react";
import { OrthoHeader } from "./_components/ortho-header";
import { QuickMenu } from "./_components/quick-menu";

// 정형외과 전용: 신뢰감 있는 중립 산세리프.
const sans = Noto_Sans_KR({
  weight: ["400", "500", "700", "900"],
  subsets: ["latin"],
  variable: "--font-ortho",
  display: "swap",
});

export const metadata: Metadata = {
  title: "세움 정형외과 — 척추·관절 비수술 클리닉",
  description: "정확한 진단부터. 척추·관절·스포츠손상 비수술 치료와 1:1 재활.",
  robots: { index: false },
};

export default function OrthoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`${sans.variable} min-h-screen bg-white font-[family-name:var(--font-ortho)] text-[#16233B] antialiased`}
    >
      {/* 상단 유틸 바 */}
      <div className="hidden bg-[#123B7A] text-white md:block">
        <div className="mx-auto flex h-9 max-w-6xl items-center justify-between px-6 text-xs">
          <span className="flex items-center gap-1.5">
            <MapPin className="size-3.5" /> 서울 강남구 테헤란로 302, 5층
          </span>
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5">
              <Clock className="size-3.5" /> 평일 09:00–18:30 · 토 09:00–13:00
            </span>
            <span className="flex items-center gap-1.5 font-bold">
              <Phone className="size-3.5" /> 02-1234-5678
            </span>
          </div>
        </div>
      </div>

      <OrthoHeader />
      <QuickMenu />
      {children}

      {/* 푸터 */}
      <footer className="border-t border-[#E3ECF6] bg-[#F4F8FD]">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2">
              <Logo />
              <span className="text-lg font-black">세움 정형외과</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#5B6B84]">
              척추·관절·스포츠손상, 정확한 진단과 비수술 치료.
              <br />
              서울 강남구 테헤란로 302, 5층
            </p>
          </div>
          <div className="text-sm">
            <p className="mb-3 font-bold">진료시간</p>
            <ul className="space-y-1.5 text-[#5B6B84]">
              <li>평일 09:00 – 18:30</li>
              <li>토요일 09:00 – 13:00</li>
              <li>점심 13:00 – 14:00</li>
              <li>일요일·공휴일 휴진</li>
            </ul>
          </div>
          <div className="text-sm">
            <p className="mb-3 font-bold">대표전화</p>
            <p className="text-2xl font-black text-[#123B7A]">02-1234-5678</p>
            <p className="mt-2 text-[#5B6B84]">전화 예약·문의 가능</p>
          </div>
        </div>
        <div className="border-t border-[#E3ECF6] py-4 text-center text-xs text-[#8A97AC]">
          © 2026 세움 정형외과. JH Foliopus 데모.
        </div>
      </footer>
    </div>
  );
}

function Logo() {
  return (
    <span className="grid size-7 place-items-center rounded-md bg-[#1E63D6] text-white">
      <svg viewBox="0 0 24 24" className="size-4" fill="none" aria-hidden>
        <path d="M12 3v18M7 8v8M17 8v8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    </span>
  );
}
