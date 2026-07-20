import type { Metadata } from "next";
import { Nanum_Myeongjo } from "next/font/google";
import { CafeHeader } from "./_components/cafe-header";

// 카페 데모 전용 세리프 웹폰트(에디토리얼 감성). 스코프: .cafe-scope .font-serif (globals).
const cafeSerif = Nanum_Myeongjo({
  weight: ["400", "700", "800"],
  subsets: ["latin"],
  variable: "--font-cafe-serif",
  display: "swap",
});

// 카페 데모 — 마케팅 레이아웃 밖(그룹 아님)이라 우리 헤더/푸터가 안 붙음.
// 크림 배경 + 세리프 헤딩으로 포트폴리오 본사이트와 완전히 다른 톤.
export const metadata: Metadata = {
  title: "Brew Stand — 스페셜티 카페",
  description: "매일 정성으로 내린 한 잔. 스페셜티 원두와 편안한 공간.",
  robots: { index: false }, // 데모라 검색 색인 제외
};

export default function CafeDemoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`cafe-scope min-h-screen bg-[#F7F3EC] font-sans text-[#2B2420] antialiased ${cafeSerif.variable}`}
    >
      <CafeHeader />

      {children}

      {/* 카페 전용 푸터 */}
      <footer className="border-t border-[#E3D9C8] bg-[#EFE7D8]">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-12 md:flex-row md:items-center md:justify-between">
          <span className="font-serif text-lg tracking-[0.12em]">BREW STAND</span>
          <p className="text-sm text-[#7A7060]">
            서울 성동구 성수이로7길 24 · 매일 08:00 – 22:00 · @brew.stand
          </p>
          <p className="text-xs text-[#A2937B]">
            © 2026 Brew Stand. JH Foliopus 데모.
          </p>
        </div>
      </footer>
    </div>
  );
}
