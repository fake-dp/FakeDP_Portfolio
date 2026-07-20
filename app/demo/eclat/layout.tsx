import type { Metadata } from "next";
import { Song_Myung, Noto_Sans_KR } from "next/font/google";
import { EclatHeader } from "./_components/eclat-header";
import { EclatQuick } from "./_components/eclat-quick";

// 다크 럭셔리 피부과: 얇고 우아한 명조 + 라이트 산세리프.
const serif = Song_Myung({
  weight: "400",
  variable: "--font-eclat-serif",
  display: "swap",
});
const sans = Noto_Sans_KR({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-eclat-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ÉCLAT 피부과의원 — 프리미엄 피부·안티에이징",
  description: "피부가 가장 빛나는 순간. 색소·리프팅·안티에이징 맞춤 프로그램.",
  robots: { index: false },
};

export default function EclatLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`${serif.variable} ${sans.variable} min-h-screen bg-[#16120E] font-[family-name:var(--font-eclat-sans)] font-light text-[#F2EBE0] antialiased`}
    >
      <EclatHeader />
      <EclatQuick />
      {children}

      <footer className="border-t border-[#322A20] bg-[#120F0B]">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-12 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="font-[family-name:var(--font-eclat-serif)] text-2xl tracking-[0.3em] text-[#C8A96B]">
              ÉCLAT
            </span>
            <p className="mt-2 text-sm text-[#A99E8D]">
              서울 강남구 압구정로 000 · 매일 10:00–19:00 · @eclat.clinic
            </p>
          </div>
          <p className="text-3xl font-[family-name:var(--font-eclat-serif)] text-[#F2EBE0]">
            02-1234-5678
          </p>
        </div>
        <div className="border-t border-[#322A20] py-4 text-center text-xs text-[#7C7365]">
          © 2026 ÉCLAT Clinic. JH Foliopus 데모.
        </div>
      </footer>
    </div>
  );
}
