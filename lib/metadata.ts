import type { Metadata } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const SITE_NAME = "JH Foliopus";

interface BuildMetadataArgs {
  title: string;
  description: string;
  path?: string;
  ogImage?: string;
}

// 각 라우트 metadata 생성 헬퍼(05-15-6). canonical + OG + Twitter 카드.
export function buildMetadata({
  title,
  description,
  path = "/",
  ogImage,
}: BuildMetadataArgs): Metadata {
  const url = new URL(path, SITE_URL).toString();
  const images = ogImage ? [ogImage] : undefined;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: "ko_KR",
      type: "website",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images,
    },
  };
}
