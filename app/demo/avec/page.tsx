import Image from "next/image";
import Link from "next/link";
import { Truck, RefreshCw, BadgeCheck } from "lucide-react";
import { MotionReveal } from "@/components/common/motion-reveal";
import { ProductCard } from "./_components/product-card";
import { PRODUCTS } from "./_components/products";

const BASE = "/demo/avec";
const CATS = [["아우터", "outer"], ["상의", "top"], ["하의", "bottom"], ["원피스", "dress"]] as const;
const BENEFITS = [
  { icon: Truck, title: "무료배송", sub: "10만원 이상 구매 시" },
  { icon: RefreshCw, title: "14일 교환·반품", sub: "받아보고 결정하세요" },
  { icon: BadgeCheck, title: "적립 혜택", sub: "구매 금액 3% 적립" },
];

export default function AvecHome() {
  const news = PRODUCTS.filter((p) => p.badge === "NEW").concat(PRODUCTS.filter((p) => p.badge !== "NEW")).slice(0, 4);
  const best = PRODUCTS.filter((p) => p.badge === "BEST").concat(PRODUCTS.filter((p) => p.badge !== "BEST")).slice(0, 4);

  return (
    <main>
      {/* ── Campaign hero (full-bleed) ── */}
      <section className="relative h-[82vh] min-h-[520px] w-full overflow-hidden bg-[#ECE8E0]">
        <Image src="/demo/avec/hero-v2.jpg" alt="AVEC 캠페인" fill priority sizes="100vw" className="object-cover object-[60%_30%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-6xl px-6 pb-16">
          <MotionReveal>
            <p className="text-xs tracking-[0.4em] text-white/80">2026 WINTER</p>
            <h1 className="mt-4 font-[family-name:var(--font-avec-display)] text-5xl font-light leading-[1.1] text-white md:text-7xl">
              Quiet,<br />but complete.
            </h1>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/85">덜어낸 자리에 남는 태도. 오래 입을수록 깊어지는 데일리 웨어.</p>
            <Link href={`${BASE}/shop`} className="mt-8 inline-block bg-white px-9 py-3.5 text-xs font-medium tracking-[0.15em] text-[#1A1A17] transition-colors hover:bg-[#F0ECE3]">
              SHOP NOW
            </Link>
          </MotionReveal>
        </div>
      </section>

      {/* ── Category band ── */}
      <section className="border-b border-[#E7E3DB]">
        <div className="mx-auto grid max-w-6xl grid-cols-2 md:grid-cols-4">
          {CATS.map(([label, key]) => (
            <Link key={key} href={`${BASE}/shop?cat=${key}`} className="group border-b border-r border-[#E7E3DB] py-7 text-center transition-colors hover:bg-[#F2EEE5] md:border-b-0 [&:nth-child(2n)]:border-r-0 md:[&:nth-child(2n)]:border-r md:last:border-r-0">
              <span className="text-sm tracking-[0.15em] text-[#4A463E] transition-colors group-hover:text-[#1A1A17]">{label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── New arrivals ── */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-10 flex items-end justify-between">
            <h2 className="font-[family-name:var(--font-avec-display)] text-2xl tracking-[0.15em] text-[#1A1A17] md:text-3xl">NEW ARRIVALS</h2>
            <Link href={`${BASE}/shop`} className="text-xs tracking-[0.1em] text-[#6B6558] underline underline-offset-4 hover:text-[#1A1A17]">전체 보기</Link>
          </MotionReveal>
          <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
            {news.map((p) => <MotionReveal key={p.id}><ProductCard p={p} /></MotionReveal>)}
          </div>
        </div>
      </section>

      {/* ── Lookbook ── */}
      <section id="lookbook" className="scroll-mt-16 bg-[#F2EEE5] py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-6 md:grid-cols-2">
          <MotionReveal>
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#E4DFD4]">
              <Image src="/demo/avec/lookbook-1-v2.jpg" alt="AVEC 룩북" fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover" />
            </div>
          </MotionReveal>
          <MotionReveal delay={0.1}>
            <p className="text-xs tracking-[0.3em] text-[#A7A192]">LOOKBOOK</p>
            <h2 className="mt-4 font-[family-name:var(--font-avec-display)] text-3xl leading-snug text-[#1A1A17] md:text-4xl">한 벌로<br />완성되는 하루</h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#6B6558]">고민하지 않아도 되는 옷. 톤을 맞춘 몇 벌이면, 매일 아침이 가벼워집니다. 아베크가 제안하는 이번 시즌 코디를 만나보세요.</p>
            <Link href={`${BASE}/shop`} className="mt-8 inline-block border-b border-[#1A1A17] pb-1 text-xs tracking-[0.15em] text-[#1A1A17]">VIEW THE EDIT →</Link>
          </MotionReveal>
        </div>
      </section>

      {/* ── Best ── */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-10 text-center">
            <h2 className="font-[family-name:var(--font-avec-display)] text-2xl tracking-[0.15em] text-[#1A1A17] md:text-3xl">BEST SELLERS</h2>
          </MotionReveal>
          <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
            {best.map((p) => <MotionReveal key={p.id}><ProductCard p={p} /></MotionReveal>)}
          </div>
        </div>
      </section>

      {/* ── Benefits ── */}
      <section className="border-y border-[#E7E3DB] bg-[#F2EEE5]">
        <div className="mx-auto grid max-w-5xl gap-6 px-6 py-10 sm:grid-cols-3">
          {BENEFITS.map((b) => (
            <div key={b.title} className="flex items-center gap-3.5">
              <b.icon className="size-6 shrink-0 text-[#1A1A17]" strokeWidth={1.4} />
              <div><p className="text-sm text-[#1A1A17]">{b.title}</p><p className="text-xs text-[#8A857C]">{b.sub}</p></div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Membership CTA ── */}
      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <MotionReveal>
            <p className="text-xs tracking-[0.3em] text-[#A7A192]">AVEC MEMBERSHIP</p>
            <h2 className="mt-4 font-[family-name:var(--font-avec-display)] text-3xl leading-snug text-[#1A1A17] md:text-4xl">가입하고<br />첫 구매 10% 할인</h2>
            <p className="mt-5 text-sm leading-relaxed text-[#6B6558]">신상 소식과 멤버 전용 혜택을 가장 먼저 받아보세요.</p>
            <Link href={`${BASE}/signup`} className="mt-8 inline-block bg-[#1A1A17] px-9 py-3.5 text-xs font-medium tracking-[0.15em] text-white transition-colors hover:bg-[#333]">JOIN AVEC</Link>
          </MotionReveal>
        </div>
      </section>
    </main>
  );
}
