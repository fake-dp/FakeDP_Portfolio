import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

// 05-4-3 마케팅 레이아웃: 전역 헤더/푸터. (marketing)은 URL에 노출 안 됨.
export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main className="min-h-screen">{children}</main>
      <Footer />
    </>
  );
}
