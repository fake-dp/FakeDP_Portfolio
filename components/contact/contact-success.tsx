import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CHANNELS } from "@/content/site";
import { ROUTES } from "@/lib/routes";

// 전송 성공 상태(03-9). 폼 자리 교체, 재제출 잠금. 컬러 면적 최소(success.subtle).
export function ContactSuccess() {
  return (
    <div className="flex flex-col gap-4 rounded-card border border-border bg-success-subtle p-8">
      <div className="flex items-center gap-2 text-success-fg">
        <Check className="size-5" strokeWidth={2} />
        <span className="text-h4">문의가 접수됐습니다.</span>
      </div>
      <p className="text-body-sm text-neutral-700">
        보통 하루 안에 회신드립니다. 급하시면 오픈카톡으로 연락 주세요.
      </p>
      <div className="flex flex-col gap-2 sm:flex-row">
        {CHANNELS.openKakao && (
          <Button asChild>
            <a href={CHANNELS.openKakao} target="_blank" rel="noopener noreferrer">
              오픈카톡 바로가기
            </a>
          </Button>
        )}
        <Button asChild variant="outline">
          <Link href={ROUTES.portfolio}>포트폴리오 더 보기</Link>
        </Button>
      </div>
    </div>
  );
}
