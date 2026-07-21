import { cn } from "@/lib/utils";
import { Container } from "./container";
import { MotionReveal } from "./motion-reveal";

interface SectionProps {
  /** 섹션 상단 소라벨(대문자, 04-4-4). 예: "PORTFOLIO" */
  overline?: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  id?: string;
  className?: string;
  /** 타이틀 태그. 페이지 최상단 섹션은 "h1"(페이지당 h1 1개, 05-15-5). 기본 h2. */
  titleAs?: "h1" | "h2";
  /** 섹션 헤더 정렬(기본 좌측). */
  align?: "left" | "center";
  /** 배경 톤. dark = near-black 배경 + 흰 헤더(강력한 다크 섹션). */
  tone?: "light" | "dark";
  /** Container로 감쌀지(기본 true). false면 full-bleed 배경용. */
  contained?: boolean;
  children: React.ReactNode;
}

// 04-5-2 수직 리듬 래퍼(py 72/96/120). overline/title/description 슬롯.
export function Section({
  overline,
  title,
  description,
  id,
  className,
  titleAs = "h2",
  align = "left",
  tone = "light",
  contained = true,
  children,
}: SectionProps) {
  const hasHeader = overline || title || description;
  const TitleTag = titleAs;
  const dark = tone === "dark";
  const body = (
    <>
      {hasHeader && (
        <MotionReveal
          className={cn(
            "mb-10 flex flex-col gap-3 md:mb-14",
            align === "center" && "items-center text-center",
          )}
        >
          {overline && (
            <p
              className={cn(
                "text-overline uppercase",
                dark ? "text-neutral-400" : "text-neutral-500",
              )}
            >
              {overline}
            </p>
          )}
          {title && (
            <TitleTag
              className={cn(
                "text-balance text-[28px] font-semibold tracking-[-0.015em] md:text-h2",
                dark ? "text-white" : "text-neutral-900",
              )}
            >
              {title}
            </TitleTag>
          )}
          {description && (
            <p
              className={cn(
                "max-w-prose text-body-lg",
                dark ? "text-neutral-300" : "text-neutral-600",
              )}
            >
              {description}
            </p>
          )}
        </MotionReveal>
      )}
      {children}
    </>
  );

  return (
    <section
      id={id}
      className={cn(
        "py-[72px] md:py-24 lg:py-[120px]",
        dark && "bg-neutral-900",
        className,
      )}
    >
      {contained ? <Container>{body}</Container> : body}
    </section>
  );
}
