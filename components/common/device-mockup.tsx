import Image from "next/image";
import { cn } from "@/lib/utils";

// 실제 사이트 스크린샷 목업: 데스크톱 브라우저 + 폰 겹침. 케이스 대표 비주얼.
export function DeviceMockup({
  desktop,
  mobile,
  className,
}: {
  desktop: string;
  mobile: string;
  className?: string;
}) {
  return (
    <div className={cn("relative pr-2", className)}>
      {/* 데스크톱 브라우저 */}
      <div className="overflow-hidden rounded-xl border border-border shadow-[0_28px_70px_-28px_rgba(17,17,17,0.22)] sm:mr-28">
        <div className="flex items-center gap-1.5 border-b border-border bg-surface px-4 py-2.5">
          <span className="size-2.5 rounded-full bg-neutral-200" />
          <span className="size-2.5 rounded-full bg-neutral-200" />
          <span className="size-2.5 rounded-full bg-neutral-200" />
        </div>
        <Image
          src={desktop}
          alt="데스크톱 화면"
          width={1600}
          height={900}
          sizes="(max-width: 1024px) 100vw, 1000px"
          className="w-full"
          priority
        />
      </div>
      {/* 폰 (겹침) */}
      <div className="absolute -bottom-1 right-0 w-[26%] min-w-[100px] max-w-[168px] overflow-hidden rounded-[1.5rem] border-[5px] border-neutral-900 bg-neutral-900 shadow-[0_24px_44px_-16px_rgba(17,17,17,0.4)]">
        <Image
          src={mobile}
          alt="모바일 화면"
          width={640}
          height={1246}
          sizes="168px"
          className="w-full rounded-[1.1rem]"
        />
      </div>
    </div>
  );
}
