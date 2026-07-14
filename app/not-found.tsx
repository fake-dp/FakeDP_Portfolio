import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/common/container";
import { ROUTES } from "@/lib/routes";

// 404(03-10). 담백한 카피(자조/사과 과잉 금지) + 복귀 링크 3종.
export default function NotFound() {
  return (
    <Container className="flex min-h-[70vh] flex-col items-center justify-center gap-6 py-24 text-center">
      <p className="text-overline uppercase text-neutral-400">404</p>
      <h1 className="text-[32px] font-bold tracking-[-0.025em] text-neutral-900 md:text-h1">
        페이지를 찾을 수 없습니다.
      </h1>
      <p className="max-w-prose text-body-lg text-neutral-600">
        주소가 바뀌었거나 삭제된 페이지일 수 있어요. 아래에서 이어가 주세요.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button asChild size="lg">
          <Link href={ROUTES.home}>홈으로</Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href={ROUTES.portfolio}>포트폴리오 보기</Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href={ROUTES.contact}>문의하기</Link>
        </Button>
      </div>
    </Container>
  );
}
