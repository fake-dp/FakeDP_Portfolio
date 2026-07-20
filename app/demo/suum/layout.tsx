import type { Metadata } from "next";
import { Gowun_Batang, Gowun_Dodum } from "next/font/google";
import { SuumHeader } from "./_components/suum-header";

// 요가 스튜디오 전용: 섬세한 명조(고운바탕) + 부드러운 고딕(고운돋움).
const serif = Gowun_Batang({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-suum-serif",
  display: "swap",
});
const sans = Gowun_Dodum({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-suum-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SUUM — 요가 & 필라테스 스튜디오",
  description: "천천히, 깊게. 숨을 고르는 시간. 도심 속 작은 요가 스튜디오.",
  robots: { index: false },
};

export default function SuumLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`${serif.variable} ${sans.variable} min-h-screen bg-[#F2EFE9] font-[family-name:var(--font-suum-sans)] text-[#33302A] antialiased`}
    >
      <SuumHeader />
      {children}

      <footer className="border-t border-[#D9D4C8] bg-[#EAE6DD]">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-6 py-12 text-center md:flex-row md:items-center md:justify-between md:text-left">
          <span className="font-[family-name:var(--font-suum-serif)] text-xl tracking-[0.3em] text-[#33302A]">
            SUUM
          </span>
          <p className="text-sm text-[#8A857A]">
            서울 종로구 어딘가 · 평일 07:00–22:00 · @suum.studio
          </p>
          <p className="text-xs text-[#A8A296]">© 2026 SUUM. JH Foliopus 데모.</p>
        </div>
      </footer>
    </div>
  );
}
