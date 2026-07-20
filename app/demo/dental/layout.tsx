import type { Metadata } from "next";
import { Gothic_A1 } from "next/font/google";
import { DentalHeader } from "./_components/dental-header";

// 치과 전용: 깨끗하고 친근한 Gothic A1.
const gothic = Gothic_A1({
  weight: ["400", "500", "700", "800"],
  subsets: ["latin"],
  variable: "--font-dental",
  display: "swap",
});

export const metadata: Metadata = {
  title: "바른이 치과 — 정직한 진료, 투명한 비용",
  description: "과잉진료 없이, 필요한 치료만. 비용을 미리 알려드리는 동네 치과.",
  robots: { index: false },
};

export default function DentalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`${gothic.variable} min-h-screen bg-[#FBFAF6] font-[family-name:var(--font-dental)] text-[#23302E] antialiased`}
    >
      <DentalHeader />
      {children}

      <footer className="border-t border-[#E4EBE9] bg-[#F1F7F5]">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2">
              <Mark />
              <span className="text-lg font-extrabold">바른이 치과</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#5D6B69]">
              과잉진료 없이 필요한 치료만. 비용을 먼저 알려드립니다.
              <br />
              서울 마포구 월드컵로 100, 3층
            </p>
          </div>
          <div className="text-sm">
            <p className="mb-3 font-bold">진료시간</p>
            <ul className="space-y-1.5 text-[#5D6B69]">
              <li>평일 10:00 – 19:00</li>
              <li>야간 진료 화·목 21:00까지</li>
              <li>토요일 10:00 – 14:00</li>
              <li>일·공휴일 휴진</li>
            </ul>
          </div>
          <div className="text-sm">
            <p className="mb-3 font-bold">진료 예약·문의</p>
            <p className="text-2xl font-extrabold text-[#0E9488]">02-987-6543</p>
          </div>
        </div>
        <div className="border-t border-[#E4EBE9] py-4 text-center text-xs text-[#93A29F]">
          © 2026 바른이 치과. JH Foliopus 데모.
        </div>
      </footer>
    </div>
  );
}

function Mark() {
  return (
    <span className="grid size-8 place-items-center rounded-xl bg-[#12B3A6] text-white">
      <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
        <path d="M12 3c-3 0-4 1.5-6 1.5S3 4 3 8c0 4 1.5 6 2.5 9 .6 1.8 1.2 3 2 3s1-1.5 1.5-3 .7-3 1-3 .5 1.5 1 3S13.7 20 14.5 20s1.4-1.2 2-3c1-3 2.5-5 2.5-9 0-4-1-4.5-3-4.5S15 3 12 3Z" />
      </svg>
    </span>
  );
}
