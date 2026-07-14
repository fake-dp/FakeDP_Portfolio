import { cn } from "@/lib/utils";

// 04-5-1 컨테이너: 중앙 정렬 max 1200px + 반응형 거터(20/32/48).
export function Container({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("mx-auto w-full max-w-[1200px] px-5 md:px-8 lg:px-12", className)}
      {...props}
    >
      {children}
    </div>
  );
}
