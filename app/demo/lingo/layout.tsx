import type { Metadata } from "next";
import { Poppins, Noto_Sans_KR } from "next/font/google";
import { LingoHeader } from "./_components/lingo-header";

// 밝고 에너지틱한 교육 브랜드: 라운드 지오메트릭(Poppins) + Noto Sans KR.
const display = Poppins({
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-lingo-display",
  display: "swap",
});
const sans = Noto_Sans_KR({
  weight: ["300", "400", "500", "700", "800"],
  subsets: ["latin"],
  variable: "--font-lingo-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lingo 링고 — 입이 트이는 영어 회화 학원",
  description: "소수정예 4인, 레벨별 맞춤 스피킹. 무료 레벨 테스트로 시작하세요.",
  robots: { index: false },
};

export default function LingoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      id="top"
      className={`${display.variable} ${sans.variable} min-h-screen bg-[#FCFAF5] font-[family-name:var(--font-lingo-sans)] text-[#22283B] antialiased`}
    >
      <LingoHeader />
      {children}

      <footer className="border-t border-[#ECE6DA] bg-[#F6EFE4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-[family-name:var(--font-lingo-display)] text-3xl font-bold text-[#22283B]">
              Lingo<span className="text-[#EE6A4D]">.</span>
            </p>
            <p className="mt-3 text-sm text-[#6B7086]">
              서울 강남구 강남대로 000, 5층 · 강남역 4번 출구 3분 · 평일 10:00–22:00
            </p>
          </div>
          <p className="text-2xl font-bold text-[#22283B]">02-000-0000</p>
        </div>
        <div className="border-t border-[#ECE6DA] py-4 text-center text-xs text-[#A7A395]">
          © 2026 Lingo Academy. JH Foliopus 데모.
        </div>
      </footer>
    </div>
  );
}
