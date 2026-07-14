import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";

import { cn } from "@/lib/utils";

// 04-7 버튼 변형. radius 16(rounded-lg), 글로우/네온 없음. CTA 위계: primary=문의 동선.
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-[15px] font-semibold tracking-[-0.01em] transition-all duration-150 ease-snappy focus-visible:outline-none disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        // Primary — 주요 CTA(문의하기 등). 04-7-1
        default:
          "bg-primary text-primary-foreground hover:bg-primary-hover hover:-translate-y-px hover:shadow-[0_4px_14px_-4px_rgba(37,99,235,0.45)] active:translate-y-0 active:shadow-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 disabled:bg-neutral-200 disabled:text-neutral-400 disabled:shadow-none",
        // Secondary/Outline — 보조 이동. 04-7-2
        outline:
          "border border-border bg-background text-neutral-900 hover:bg-surface hover:border-border-strong active:bg-surface-sunken focus-visible:ring-2 focus-visible:ring-neutral-900/15 focus-visible:ring-offset-2 disabled:text-neutral-400 disabled:border-neutral-100",
        // Ghost — 헤더 내비·"자세히". 04-7-3
        ghost:
          "text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900 active:bg-neutral-100 focus-visible:ring-2 focus-visible:ring-neutral-900/15",
        // Link — 인라인 텍스트 링크. 04-7-4
        link: "text-neutral-900 underline underline-offset-4 decoration-neutral-300 hover:decoration-neutral-900",
        // Destructive — 폼 파괴적 액션(제한적). 04-3-4
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90 focus-visible:ring-2 focus-visible:ring-destructive/30 focus-visible:ring-offset-2",
      },
      size: {
        default: "h-11 px-5", // md 44px (04-7)
        lg: "h-[52px] px-6", // lg 52px
        sm: "h-9 px-[14px] text-[14px]", // sm 36px
        icon: "h-10 w-10", // 아이콘 버튼 40px (04-7-5)
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  /** 전송 중 상태(04-7-1 loading): 좌측 스피너 + 비활성. */
  loading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant, size, asChild = false, loading = false, disabled, children, ...props },
    ref,
  ) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }), loading && "opacity-90")}
        ref={ref}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        {...props}
      >
        {asChild ? (
          children
        ) : (
          <>
            {loading ? <Loader2 className="size-4 animate-spin" /> : null}
            {children}
          </>
        )}
      </Comp>
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
