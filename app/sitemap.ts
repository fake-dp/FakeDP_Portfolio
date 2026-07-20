import type { MetadataRoute } from "next";
import { publishedPortfolio } from "@/content/portfolio";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

// 정적 라우트 + 포트폴리오 케이스(05-14-3).
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    "/about",
    "/services",
    "/portfolio",
    "/process",
    "/pricing",
    "/faq",
    "/contact",
    "/privacy",
  ];

  const staticPages: MetadataRoute.Sitemap = routes.map((path) => ({
    url: new URL(path, SITE_URL).toString(),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : path === "/privacy" ? 0.3 : 0.7,
  }));

  const casePages: MetadataRoute.Sitemap = publishedPortfolio.map((c) => ({
    url: new URL(`/portfolio/${c.slug}`, SITE_URL).toString(),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticPages, ...casePages];
}
