"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PortfolioCase } from "@/types/content";

type Tool = NonNullable<PortfolioCase["tools"]>[number];

// 스위트 케이스: 왼쪽 프리뷰(데스크톱+폰) + 오른쪽 툴 리스트. 클릭하면 해당 툴로 전환.
export function ProjectSwitcher({ tools }: { tools: Tool[] }) {
  const [i, setI] = useState(0);
  const t = tools[i];

  return (
    <section>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_300px]">
        {/* 프리뷰 */}
        <div className="rounded-2xl border border-border bg-surface p-5 md:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={t.url}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {/* 데스크톱 브라우저 */}
              <div className="overflow-hidden rounded-xl border border-border bg-background shadow-[0_24px_60px_-24px_rgba(17,17,17,0.22)] sm:mr-16">
                <div className="flex items-center gap-1.5 border-b border-border bg-surface px-3 py-2">
                  <span className="size-2 rounded-full bg-neutral-200" />
                  <span className="size-2 rounded-full bg-neutral-200" />
                  <span className="size-2 rounded-full bg-neutral-200" />
                </div>
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={t.shot}
                    alt={`${t.name} 데스크톱 화면`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 700px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
              {/* 폰 */}
              {t.mobileShot && (
                <div className="absolute -bottom-2 right-0 w-[24%] min-w-[80px] max-w-[132px] overflow-hidden rounded-[1.3rem] border-[5px] border-neutral-900 bg-neutral-900 shadow-[0_20px_40px_-14px_rgba(17,17,17,0.4)]">
                  <div className="relative aspect-[640/1246] w-full">
                    <Image
                      src={t.mobileShot}
                      alt={`${t.name} 모바일 화면`}
                      fill
                      sizes="132px"
                      className="rounded-[0.95rem] object-cover object-top"
                    />
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 툴 리스트 */}
        <div className="flex flex-col gap-3">
          {tools.map((tool, idx) => (
            <button
              key={tool.url}
              onClick={() => setI(idx)}
              aria-pressed={idx === i}
              className={cn(
                "flex flex-col gap-1 rounded-xl border p-4 text-left transition-colors",
                idx === i
                  ? "border-neutral-900 bg-background"
                  : "border-border bg-background hover:border-border-strong",
              )}
            >
              <span className="text-h4 text-neutral-900">{tool.name}</span>
              <span className="text-body-sm text-neutral-600">{tool.desc}</span>
            </button>
          ))}
          <a
            href={t.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-flex w-fit items-center gap-1 text-body-sm font-medium text-primary hover:underline"
          >
            {t.name} 열어보기
            <ExternalLink className="size-4" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </section>
  );
}
