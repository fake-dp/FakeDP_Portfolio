import type { Metadata } from "next";
import { Jost, Noto_Sans_KR } from "next/font/google";
import { CartProvider } from "./_components/cart-provider";
import { AvecHeader } from "./_components/avec-header";
import { CartDrawer } from "./_components/cart-drawer";

// 에디토리얼 미니멀 패션: Jost(지오메트릭) + Noto Sans KR.
const display = Jost({ weight: ["400", "500", "600"], subsets: ["latin"], variable: "--font-avec-display", display: "swap" });
const sans = Noto_Sans_KR({ weight: ["300", "400", "500", "700"], subsets: ["latin"], variable: "--font-avec-sans", display: "swap" });

export const metadata: Metadata = {
  title: "AVEC 아베크 — 데일리 미니멀 웨어",
  description: "군더더기 없는 데일리 웨어. 오늘의 무드를 완성하는 미니멀 패션 브랜드.",
  robots: { index: false },
};

export default function AvecLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${display.variable} ${sans.variable} min-h-screen bg-[#FAFAF8] font-[family-name:var(--font-avec-sans)] font-light text-[#1A1A17] antialiased`}>
      <CartProvider>
        <AvecHeader />
        {children}
        <CartDrawer />

        <footer className="mt-10 border-t border-[#E7E3DB] bg-[#F2EEE5]">
          <div className="mx-auto grid max-w-6xl gap-8 px-6 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <p className="font-[family-name:var(--font-avec-display)] text-2xl tracking-[0.3em] text-[#1A1A17]">AVEC</p>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#8A857C]">덜어낼수록 완성되는 옷. 아베크는 오래 입는 데일리 미니멀 웨어를 만듭니다.</p>
            </div>
            <div className="text-sm text-[#6B6558]">
              <p className="mb-3 tracking-[0.1em] text-[#1A1A17]">SHOP</p>
              <ul className="space-y-2 text-[#8A857C]"><li>아우터</li><li>상의 · 하의</li><li>원피스</li></ul>
            </div>
            <div className="text-sm text-[#6B6558]">
              <p className="mb-3 tracking-[0.1em] text-[#1A1A17]">CS</p>
              <ul className="space-y-2 text-[#8A857C]"><li>평일 10:00–17:00</li><li>교환·반품 14일</li><li>@avec.official</li></ul>
            </div>
          </div>
          <div className="border-t border-[#E7E3DB] py-4 text-center text-xs text-[#A7A192]">© 2026 AVEC. JH Foliopus 데모 · 실제 판매처가 아닙니다.</div>
        </footer>
      </CartProvider>
    </div>
  );
}
