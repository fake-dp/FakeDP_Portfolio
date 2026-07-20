import type { Metadata } from "next";
import { Cormorant_Garamond, Noto_Sans_KR } from "next/font/google";
import { MueHeader } from "./_components/mue-header";

// 살롱 감성: 우아한 세리프(라틴) + 라이트 산세리프(한글).
const serif = Cormorant_Garamond({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-mue-serif",
  display: "swap",
});
const sans = Noto_Sans_KR({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-mue-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MUÉ — 헤어 & 네일 살롱",
  description: "당신의 무드를 완성하는 곳. 디자이너별 예약, 시술 갤러리를 만나보세요.",
  robots: { index: false },
};

export default function MueLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      id="top"
      className={`${serif.variable} ${sans.variable} min-h-screen bg-[#F6F0F1] font-[family-name:var(--font-mue-sans)] font-light text-[#2A2224] antialiased`}
    >
      <MueHeader />
      {children}

      <footer className="border-t border-[#E4D9DC] bg-[#EFE5E8]">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-[family-name:var(--font-mue-serif)] text-4xl tracking-[0.2em] text-[#2A2224]">
              MUÉ
            </p>
            <p className="mt-3 text-sm text-[#8A7C80]">
              서울 성동구 성수이로 00 · 화–일 11:00–21:00 · 월 휴무 · @mue.salon
            </p>
          </div>
          <p className="font-[family-name:var(--font-mue-serif)] text-3xl text-[#2A2224]">
            02-000-0000
          </p>
        </div>
        <div className="border-t border-[#E4D9DC] py-4 text-center text-xs text-[#A99CA0]">
          © 2026 MUÉ Salon. JH Foliopus 데모.
        </div>
      </footer>
    </div>
  );
}
