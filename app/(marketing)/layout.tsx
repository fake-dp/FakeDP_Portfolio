import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

// 05-4-3 마케팅 레이아웃: 전역 헤더/푸터. (marketing)은 URL에 노출 안 됨.
export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      {/* flex-1: 콘텐츠가 짧아도 푸터가 화면 바닥에 붙고, min-h-screen처럼 강제 스크롤/공백이 생기지 않음. */}
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
