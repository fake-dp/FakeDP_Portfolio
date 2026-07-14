import { MessageCircle, AtSign, Code2, Mail } from "lucide-react";
import { CopyButton } from "@/components/common/copy-button";
import { CHANNELS } from "@/content/site";
import { cn } from "@/lib/utils";

// 다채널 링크(03-9, server). 오픈카톡 강조. env 없으면 비활성 표시(UI는 항상 노출).
export function ContactChannels() {
  const links = [
    { key: "openKakao", label: "오픈카톡", hint: "가장 빠른 문의", href: CHANNELS.openKakao, icon: MessageCircle, primary: true },
    { key: "threads", label: "Threads", hint: "매일의 기록", href: CHANNELS.threads, icon: AtSign },
    { key: "github", label: "GitHub", hint: "코드", href: CHANNELS.github, icon: Code2 },
  ];

  return (
    <div className="flex flex-col gap-3">
      {links.map((c) => {
        const Icon = c.icon;
        const enabled = Boolean(c.href);
        const base =
          "flex items-center gap-3 rounded-card border p-4 transition-colors";
        const content = (
          <>
            <Icon className="size-5 shrink-0 text-neutral-900" strokeWidth={1.5} />
            <span className="flex flex-col">
              <span className="text-body font-medium text-neutral-900">{c.label}</span>
              <span className="text-caption text-neutral-500">{c.hint}</span>
            </span>
          </>
        );
        return enabled ? (
          <a
            key={c.key}
            href={c.href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              base,
              c.primary
                ? "border-neutral-900 hover:bg-neutral-50"
                : "border-border hover:border-border-strong",
            )}
          >
            {content}
          </a>
        ) : (
          <div
            key={c.key}
            aria-disabled
            className={cn(base, "border-border opacity-60")}
            title="준비 중 — 배포 시 연결됩니다"
          >
            {content}
          </div>
        );
      })}

      {/* Email: mailto + 주소 텍스트 + 복사 */}
      <div className="flex items-center gap-3 rounded-card border border-border p-4">
        <Mail className="size-5 shrink-0 text-neutral-900" strokeWidth={1.5} />
        <span className="flex min-w-0 flex-col">
          <span className="text-body font-medium text-neutral-900">Email</span>
          {CHANNELS.email ? (
            <a
              href={`mailto:${CHANNELS.email}`}
              className="truncate text-caption text-neutral-500 underline decoration-neutral-300 underline-offset-2"
            >
              {CHANNELS.email}
            </a>
          ) : (
            <span className="text-caption text-neutral-400">준비 중 — 배포 시 연결됩니다</span>
          )}
        </span>
        {CHANNELS.email && (
          <span className="ml-auto">
            <CopyButton value={CHANNELS.email} label="주소 복사" />
          </span>
        )}
      </div>
    </div>
  );
}
