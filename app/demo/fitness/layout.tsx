import type { Metadata } from "next";
import { Anton } from "next/font/google";
import { FitnessHeader } from "./_components/fitness-header";

// 피트니스 데모 전용 디스플레이 폰트(콘덴스드 헤비, 영문). 한글은 Pretendard 900.
const fitnessDisplay = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-fitness",
  display: "swap",
});

export const metadata: Metadata = {
  title: "FORGE — Strength & Conditioning",
  description: "한계를 다시 쓰는 곳. 크로스핏·펑셔널·PT 통합 피트니스.",
  robots: { index: false },
};

export default function FitnessLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`min-h-screen bg-[#0B0B0D] font-sans text-white antialiased ${fitnessDisplay.variable}`}
    >
      <FitnessHeader />

      {children}

      <footer className="border-t border-white/10 bg-[#0B0B0D]">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-12 md:flex-row md:items-center md:justify-between">
          <span className="font-[family-name:var(--font-fitness)] text-2xl tracking-wide">
            FORGE
          </span>
          <p className="text-sm text-white/50">
            서울 성동구 왕십리로 88 · 05:00 – 24:00 · @forge.gym
          </p>
          <p className="text-xs text-white/30">© 2026 FORGE. JH Foliopus 데모.</p>
        </div>
      </footer>
    </div>
  );
}
