import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { Toaster } from "@/components/ui/sonner";
import { SiteJsonLd } from "@/components/common/json-ld";
import "./globals.css";

// Pretendard Variable self-host(04-4-1). FOUT/성능 최적화.
const pretendard = localFont({
  src: "../public/fonts/PretendardVariable.woff2",
  variable: "--font-pretendard",
  display: "swap",
  weight: "45 920",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "JH Foliopus — 감각적인 웹사이트를 제대로 만듭니다.",
    template: "%s | JH Foliopus",
  },
  description:
    "홈페이지 제작부터 랜딩페이지·병원·카페 홈페이지·AI 서비스까지. 목적에 맞는 웹사이트를 빠르고 감각적으로 제작합니다.",
  keywords: [
    "홈페이지 제작",
    "웹사이트 제작",
    "랜딩페이지 제작",
    "병원 홈페이지 제작",
    "카페 홈페이지 제작",
    "AI 서비스 제작",
  ],
  openGraph: {
    type: "website",
    siteName: "JH Foliopus",
    locale: "ko_KR",
    url: SITE_URL,
    title: "JH Foliopus — 감각적인 웹사이트를 제대로 만듭니다.",
    description:
      "브랜드 홈페이지부터 커머스·AI 서비스까지, 목적에 맞는 웹사이트를 기획·디자인·개발합니다.",
  },
  twitter: {
    card: "summary_large_image",
    title: "JH Foliopus — 감각적인 웹사이트를 제대로 만듭니다.",
    description:
      "브랜드 홈페이지부터 커머스·AI 서비스까지, 목적에 맞는 웹사이트를 기획·디자인·개발합니다.",
  },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={pretendard.variable}>
      <body className="font-sans antialiased">
        <SiteJsonLd />
        {children}
        <Toaster />
        <Analytics />
      </body>
    </html>
  );
}
