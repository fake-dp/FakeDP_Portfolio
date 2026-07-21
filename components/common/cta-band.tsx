import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "./container";

interface CtaBandProps {
  eyebrow?: string;
  title: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
}

// 03-11-7 하단 반복 CTA 밴드(막다른 페이지 방지).
// 다크 섹션: near-black 배경 + 흰 글씨 + 블루 Primary CTA로 강력한 마무리(신뢰+에너지).
export function CtaBand({ eyebrow, title, primary, secondary }: CtaBandProps) {
  return (
    <section className="bg-neutral-900">
      <Container>
        <div className="flex flex-col items-center gap-6 py-20 text-center md:py-28">
          <div className="flex flex-col gap-3">
            {eyebrow && (
              <p className="text-overline uppercase text-neutral-500">{eyebrow}</p>
            )}
            <h2 className="text-balance text-[28px] font-semibold tracking-[-0.015em] text-white md:text-h2">
              {title}
            </h2>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button asChild size="lg">
              <Link href={primary.href}>{primary.label}</Link>
            </Button>
            {secondary && (
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/25 bg-transparent text-white hover:border-white/40 hover:bg-white/10 hover:text-white"
              >
                <Link href={secondary.href}>{secondary.label}</Link>
              </Button>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
