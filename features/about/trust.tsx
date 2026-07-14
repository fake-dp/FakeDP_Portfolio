import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/common/section";
import { CHANNELS } from "@/content/site";
import { ROUTES } from "@/lib/routes";

// 신뢰 요소(03-3): 만든 것들(Portfolio) · 매일의 기록(Threads) · 성능 지향.
export function AboutTrust() {
  const items = [
    {
      title: "만든 것들",
      body: "업종별 작업을 케이스로 정리했습니다. 결과물을 직접 확인해 보세요.",
      href: ROUTES.portfolio,
      external: false,
      cta: "포트폴리오 보기",
    },
    {
      title: "매일의 기록",
      body: "제작 과정과 개선 과정을 Threads에 꾸준히 남깁니다.",
      href: CHANNELS.threads,
      external: true,
      cta: "Threads에서 보기",
    },
    {
      title: "성능에 진심",
      body: "빠른 로딩과 부드러운 인터랙션을 기준으로 삼습니다. 느린 사이트는 만들지 않습니다.",
      href: "",
      external: false,
      cta: "",
    },
  ];

  return (
    <Section overline="PROOF" title="말보다 증거로.">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="flex flex-col gap-3 rounded-card border border-border p-6 md:p-8"
          >
            <h3 className="text-h4 text-neutral-900">{item.title}</h3>
            <p className="flex-1 text-body-sm text-neutral-600">{item.body}</p>
            {item.href && item.cta && (
              <Link
                href={item.href}
                {...(item.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="inline-flex w-fit items-center gap-1 text-body-sm font-medium text-neutral-900 underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-neutral-900"
              >
                {item.cta}
                {item.external && <ArrowUpRight className="size-4" strokeWidth={1.5} />}
              </Link>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}
