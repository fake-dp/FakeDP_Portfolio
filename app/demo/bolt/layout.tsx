import type { Metadata } from "next";
import { Archivo_Black, Space_Grotesk } from "next/font/google";
import { BoltHeader } from "./_components/bolt-header";

// 네오브루탈 팝 카페 전용 폰트: 청키 디스플레이 + 그로테스크 본문.
const display = Archivo_Black({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bolt-display",
  display: "swap",
});
const body = Space_Grotesk({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-bolt-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BOLT & BEAN — 팝 디저트 카페",
  description: "시끄럽고 달콤한 동네 디저트 카페. 커피 한 방, 디저트 한 입.",
  robots: { index: false },
};

export default function BoltLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#FFFCF2] font-[family-name:var(--font-bolt-body)] text-[#111] antialiased`}
    >
      <BoltHeader />
      {children}

      {/* 푸터 */}
      <footer className="border-t-[3px] border-[#111] bg-[#2B4DFF] text-[#FFFCF2]">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 md:flex-row md:items-center md:justify-between">
          <span className="font-[family-name:var(--font-bolt-display)] text-2xl tracking-tight">
            BOLT & BEAN
          </span>
          <p className="text-sm">서울 마포구 어딘가 · 매일 11:00–23:00 · @bolt.bean</p>
          <p className="text-xs text-[#FFFCF2]/70">© 2026 BOLT & BEAN. JH Foliopus 데모.</p>
        </div>
      </footer>
    </div>
  );
}
