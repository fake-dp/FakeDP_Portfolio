import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { PortfolioCase } from "@/types/content";

// 스위트 케이스: 각 툴 라이브 데모 3개 카드(스크린샷 + 링크). 헤더 스위처와 별개로 바로가기 제공.
export function CaseTools({ tools }: { tools: NonNullable<PortfolioCase["tools"]> }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-overline uppercase text-neutral-500">라이브 데모</h2>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {tools.map((t) => (
          <a
            key={t.url}
            href={t.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col overflow-hidden rounded-2xl border border-border transition-all duration-200 ease-out-soft hover:-translate-y-0.5 hover:border-border-strong hover:shadow-[0_8px_24px_-12px_rgba(17,17,17,0.10)]"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-neutral-100">
              <Image
                src={t.shot}
                alt={`${t.name} 화면`}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col gap-2 p-5">
              <div className="flex items-center gap-1 text-neutral-900">
                <h3 className="text-h4">{t.name}</h3>
                <ArrowUpRight
                  className="size-4 text-neutral-400 transition-colors group-hover:text-primary"
                  strokeWidth={2}
                />
              </div>
              <p className="text-body-sm text-neutral-600">{t.desc}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
