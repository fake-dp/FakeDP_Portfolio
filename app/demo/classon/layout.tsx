import type { Metadata } from "next";
import { Space_Grotesk, Noto_Sans_KR } from "next/font/google";
import { EnrollProvider } from "./_components/enroll-provider";
import { ClassonHeader } from "./_components/classon-header";

// 모던 에듀테크 플랫폼: Space Grotesk(디스플레이) + Noto Sans KR.
const display = Space_Grotesk({
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-classon-display",
  display: "swap",
});
const sans = Noto_Sans_KR({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-classon-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ClassOn 클래스온 — 온라인 클래스 플랫폼",
  description: "개발·디자인·데이터까지, 나에게 맞는 온라인 강의를 만나보세요.",
  robots: { index: false },
};

export default function ClassonLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`${display.variable} ${sans.variable} min-h-screen bg-[#F7F7FB] font-[family-name:var(--font-classon-sans)] text-[#16161D] antialiased`}
    >
      <EnrollProvider>
        <ClassonHeader />
        {children}

        <footer className="mt-8 border-t border-[#ECECF3] bg-white">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-10 md:flex-row md:items-center md:justify-between">
            <p className="font-[family-name:var(--font-classon-display)] text-xl font-bold text-[#16161D]">ClassOn</p>
            <p className="text-sm text-[#8A8A99]">개발·디자인·데이터·생산성·영상 온라인 클래스</p>
          </div>
          <div className="border-t border-[#ECECF3] py-4 text-center text-xs text-[#B0B0BD]">
            © 2026 ClassOn. JH Foliopus 데모.
          </div>
        </footer>
      </EnrollProvider>
    </div>
  );
}
