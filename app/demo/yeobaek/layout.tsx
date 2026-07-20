import type { Metadata } from "next";
import { Noto_Serif_KR, Noto_Sans_KR } from "next/font/google";
import { CartProvider } from "./_components/cart-provider";
import { ShopHeader } from "./_components/shop-header";
import { CartDrawer } from "./_components/cart-drawer";
import { AtSign } from "lucide-react";

// 여백: 따뜻한 페이퍼 톤 + 명조 디스플레이의 미니멀 리빙 커머스.
const serif = Noto_Serif_KR({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-yeobaek-serif",
  display: "swap",
});
const sans = Noto_Sans_KR({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-yeobaek-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "여백 YEOBAEK — 일상에 여백을 더하는 리빙 오브제",
  description: "무유 도자, 세라믹 오브제, 워싱 린넨까지. 담담한 물건이 만드는 여백의 공간.",
  robots: { index: false },
};

export default function YeobaekLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      id="top"
      className={`${serif.variable} ${sans.variable} min-h-screen bg-[#F6F3ED] font-[family-name:var(--font-yeobaek-sans)] font-light text-[#232019] antialiased`}
    >
      <CartProvider>
        <ShopHeader />
        {children}
        <CartDrawer />

        <footer className="mt-8 border-t border-[#E4DDD0] bg-[#EFEAE0]">
          <div className="mx-auto grid max-w-6xl gap-8 px-6 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <p className="font-[family-name:var(--font-yeobaek-serif)] text-2xl tracking-[0.35em]">
                여백
              </p>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#7A7263]">
                덜어낼수록 선명해지는 일상. 여백은 담담한 리빙 오브제를 큐레이션합니다.
              </p>
            </div>
            <div className="text-sm text-[#5A5348]">
              <p className="mb-3 font-medium text-[#232019]">SHOP</p>
              <ul className="space-y-2 text-[#7A7263]">
                <li>테이블웨어</li>
                <li>오브제</li>
                <li>패브릭 · 조명</li>
              </ul>
            </div>
            <div className="text-sm text-[#5A5348]">
              <p className="mb-3 font-medium text-[#232019]">CS</p>
              <ul className="space-y-2 text-[#7A7263]">
                <li>평일 10:00 – 17:00</li>
                <li>주말·공휴일 휴무</li>
                <li className="flex items-center gap-1.5">
                  <AtSign className="size-4" /> yeobaek.living
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-[#E4DDD0] py-4 text-center text-xs text-[#9A9284]">
            © 2026 YEOBAEK. JH Foliopus 데모 · 실제 판매처가 아닙니다.
          </div>
        </footer>
      </CartProvider>
    </div>
  );
}
