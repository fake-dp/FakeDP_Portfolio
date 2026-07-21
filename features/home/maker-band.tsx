import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/common/container";
import { ROUTES } from "@/lib/routes";

// 홈 "만드는 사람" 밴드 — 제품 위주 랜딩에 사람 냄새(신뢰) 한 스푼.
export function MakerBand() {
  return (
    <section className="border-t border-border bg-surface">
      <Container className="grid items-center gap-10 py-20 md:grid-cols-2 md:gap-14 md:py-24">
        <div className="overflow-hidden rounded-card border border-border">
          <Image
            src="/about/workspace-detail.jpg"
            alt="키보드로 코드를 작성하는 손"
            width={705}
            height={627}
            sizes="(max-width: 768px) 100vw, 560px"
            className="aspect-[5/4] w-full object-cover"
          />
        </div>
        <div className="flex flex-col items-start gap-5">
          <p className="text-overline uppercase text-neutral-500">MAKER</p>
          <h2 className="text-h2 tracking-[-0.015em] text-neutral-900">
            기획부터 배포까지,
            <br />
            한 사람이 끝까지.
          </h2>
          <p className="max-w-prose text-body-lg text-neutral-600">
            디자인·개발·배포를 한 사람이 맡습니다. 소통은 단순하게, 결과는 빠르게.
            대행사처럼 단계마다 흩어지지 않아, 처음 그린 그림 그대로 완성됩니다.
          </p>
          <Link
            href={ROUTES.about}
            className="inline-flex items-center gap-1.5 text-body font-medium text-primary transition-colors hover:text-primary/80"
          >
            만든 사람 이야기
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
