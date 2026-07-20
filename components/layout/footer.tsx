import Link from "next/link";
import { Container } from "@/components/common/container";
import { SITE, FOOTER_NAV, CHANNELS } from "@/content/site";
import { ROUTES } from "@/lib/routes";

// 전역 푸터(server, 03-11-2). 브랜드 한 줄 + 사이트 링크(8) + 채널 + 저작권 + 개인정보 최소 고지.
export function Footer() {
  const year = new Date().getFullYear();

  const channels = [
    { label: "오픈카톡", href: CHANNELS.openKakao, external: true },
    { label: "Threads", href: CHANNELS.threads, external: true },
    { label: "GitHub", href: CHANNELS.github, external: true },
    {
      label: "Email",
      href: CHANNELS.email ? `mailto:${CHANNELS.email}` : "",
      external: false,
    },
  ].filter((c) => c.href);

  return (
    <footer className="border-t border-border bg-surface">
      <Container>
        <div className="flex flex-col gap-10 py-16 md:flex-row md:justify-between md:py-20">
          {/* 브랜드 */}
          <div className="flex flex-col gap-2">
            <span className="text-[20px] font-bold tracking-[-0.02em] text-neutral-900">
              {SITE.name}
            </span>
            <p className="max-w-xs text-body-sm text-neutral-500">{SITE.brandLine}</p>
          </div>

          {/* 링크 그룹 */}
          <div className="flex flex-col gap-10 sm:flex-row sm:gap-16">
            <nav aria-label="사이트 링크" className="flex flex-col gap-3">
              <p className="text-overline uppercase text-neutral-400">Sitemap</p>
              {FOOTER_NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-body-sm text-neutral-600 transition-colors hover:text-neutral-900"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {channels.length > 0 && (
              <nav aria-label="채널" className="flex flex-col gap-3">
                <p className="text-overline uppercase text-neutral-400">Channels</p>
                {channels.map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    {...(c.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="text-body-sm text-neutral-600 transition-colors hover:text-neutral-900"
                  >
                    {c.label}
                  </a>
                ))}
              </nav>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-border py-6 text-caption text-neutral-500 md:flex-row md:items-center md:justify-between">
          <span>© {year} {SITE.name}. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <span>문의 시 입력하신 정보는 상담 목적으로만 사용됩니다.</span>
            <Link
              href={ROUTES.privacy}
              className="underline underline-offset-4 transition-colors hover:text-neutral-900"
            >
              개인정보처리방침
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
