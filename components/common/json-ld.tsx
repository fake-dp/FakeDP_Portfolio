import { SITE, CHANNELS } from "@/content/site";

// 사이트 전역 구조화 데이터(JSON-LD). 검색엔진이 브랜드를 하나의 엔티티로 인식하게 함.
// Organization(웹 제작 스튜디오) + WebSite. SITE_URL은 도메인 연결 시 자동 반영.
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export function SiteJsonLd() {
  const sameAs = [CHANNELS.threads].filter(Boolean);

  const graph = [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE.name,
      url: SITE_URL,
      description: SITE.description,
      logo: `${SITE_URL}/apple-icon.png`,
      image: `${SITE_URL}/opengraph-image.jpg`,
      ...(sameAs.length ? { sameAs } : {}),
      areaServed: "KR",
      knowsLanguage: "ko",
      // 취급 서비스 — 검색 문맥 보강
      knowsAbout: [
        "홈페이지 제작",
        "웹사이트 제작",
        "랜딩페이지 제작",
        "쇼핑몰 제작",
        "AI 서비스 개발",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE.name,
      description: SITE.description,
      inLanguage: "ko-KR",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ];

  const jsonLd = { "@context": "https://schema.org", "@graph": graph };

  return (
    <script
      type="application/ld+json"
      // JSON.stringify 결과만 주입(사용자 입력 없음) — XSS 안전.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
