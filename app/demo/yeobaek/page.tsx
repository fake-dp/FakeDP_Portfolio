import Image from "next/image";
import { Truck, ShieldCheck, Leaf, Star } from "lucide-react";
import { MotionReveal } from "@/components/common/motion-reveal";
import { ProductGrid } from "./_components/product-grid";
import { ProductDetail } from "./_components/product-detail";

const VALUES = [
  { icon: Truck, title: "무료배송", sub: "5만원 이상 · 당일 출고" },
  { icon: ShieldCheck, title: "파손 100% 교환", sub: "오는 길 걱정 없이" },
  { icon: Leaf, title: "핸드메이드", sub: "장인이 빚은 물건" },
];

const REVIEWS = [
  {
    name: "김*은",
    product: "무유 도자 접시 4P",
    rating: 5,
    body: "사진보다 실물이 훨씬 담백해요. 어떤 음식을 담아도 예쁘게 나와서 매일 씁니다.",
  },
  {
    name: "이*아",
    product: "무드 세라믹 조명",
    rating: 5,
    body: "저녁에 켜두면 공간 온도가 달라져요. 선물했더니 다들 어디 거냐고 물어봐요.",
  },
  {
    name: "박*현",
    product: "워싱 린넨 테이블러너",
    rating: 4,
    body: "구김이 오히려 멋스럽네요. 세탁해도 잘 마르고 관리가 편해서 좋아요.",
  },
];

export default function YeobaekPage() {
  return (
    <main>
      {/* ── Hero (editorial split) ── */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 pb-16 pt-10 md:grid-cols-2 md:gap-14 md:pb-24 md:pt-16">
        <MotionReveal>
          <p className="text-sm tracking-[0.4em] text-[#A6603D]">LIVING &amp; OBJECT</p>
          <h1 className="mt-5 font-[family-name:var(--font-yeobaek-serif)] text-5xl leading-[1.18] text-[#232019] md:text-6xl">
            일상에
            <br />
            여백을 더하다
          </h1>
          <p className="mt-6 max-w-md leading-relaxed text-[#5A5348]">
            채우기보다 덜어내는 물건들. 담담한 도자와 오브제로 오늘의 공간에 조용한
            여백을 두세요.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#shop"
              className="bg-[#232019] px-8 py-3.5 text-center text-sm tracking-[0.1em] text-[#F6F3ED] transition-colors hover:bg-[#3A342A]"
            >
              전체 상품 보기
            </a>
            <a
              href="#story"
              className="border border-[#C7BEAD] px-8 py-3.5 text-center text-sm tracking-[0.1em] text-[#232019] transition-colors hover:border-[#A6603D] hover:text-[#A6603D]"
            >
              브랜드 이야기
            </a>
          </div>
        </MotionReveal>

        <MotionReveal delay={0.1}>
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-[#ECE7DD]">
            <Image
              src="/demo/yeobaek/hero.jpg"
              alt="여백 리빙 스타일링"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </MotionReveal>
      </section>

      {/* ── Value strip ── */}
      <section className="border-y border-[#E4DDD0] bg-[#EFEAE0]">
        <div className="mx-auto grid max-w-5xl gap-6 px-6 py-8 sm:grid-cols-3">
          {VALUES.map((v) => (
            <div key={v.title} className="flex items-center gap-3.5">
              <v.icon className="size-6 shrink-0 text-[#A6603D]" strokeWidth={1.4} />
              <div>
                <p className="text-sm font-medium text-[#232019]">{v.title}</p>
                <p className="text-xs text-[#7A7263]">{v.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Shop ── */}
      <section id="shop" className="scroll-mt-16 py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-12 text-center">
            <p className="mb-3 text-sm tracking-[0.3em] text-[#A6603D]">SHOP</p>
            <h2 className="font-[family-name:var(--font-yeobaek-serif)] text-3xl text-[#232019] md:text-4xl">
              오늘의 컬렉션
            </h2>
            <p className="mt-4 text-[#7A7263]">카테고리를 골라 담아보세요.</p>
          </MotionReveal>
          <ProductGrid />
        </div>
      </section>

      {/* ── Featured detail ── */}
      <section id="detail" className="scroll-mt-16 border-y border-[#E4DDD0] bg-[#EFEAE0] py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <ProductDetail />
        </div>
      </section>

      {/* ── Curation band ── */}
      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 md:grid-cols-[1fr_0.9fr]">
          <MotionReveal>
            <div className="relative aspect-[5/4] w-full overflow-hidden rounded-lg bg-[#ECE7DD]">
              <Image
                src="/demo/yeobaek/lifestyle.jpg"
                alt="여백 스타일링 컷"
                fill
                sizes="(max-width: 768px) 100vw, 55vw"
                className="object-cover"
              />
            </div>
          </MotionReveal>
          <MotionReveal delay={0.1}>
            <p className="text-sm tracking-[0.3em] text-[#A6603D]">CURATION</p>
            <h2 className="mt-4 font-[family-name:var(--font-yeobaek-serif)] text-3xl leading-snug text-[#232019] md:text-4xl">
              물건을 고르는 일은
              <br />
              공간을 고르는 일
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-[#5A5348]">
              여백의 물건은 유행을 따르지 않습니다. 오래 곁에 둘수록 손에 익고, 시간이
              지날수록 그 자리가 자연스러워지는 것들만 골라 담았습니다.
            </p>
            <a
              href="#shop"
              className="mt-8 inline-block border-b border-[#A6603D] pb-1 text-sm tracking-wide text-[#A6603D]"
            >
              컬렉션 둘러보기 →
            </a>
          </MotionReveal>
        </div>
      </section>

      {/* ── Reviews ── */}
      <section className="border-t border-[#E4DDD0] bg-[#EFEAE0] py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-12 text-center">
            <p className="mb-3 text-sm tracking-[0.3em] text-[#A6603D]">REVIEWS</p>
            <h2 className="font-[family-name:var(--font-yeobaek-serif)] text-3xl text-[#232019] md:text-4xl">
              사용하는 분들의 이야기
            </h2>
          </MotionReveal>
          <div className="grid gap-6 md:grid-cols-3">
            {REVIEWS.map((r) => (
              <MotionReveal key={r.name}>
                <figure className="flex h-full flex-col rounded-lg border border-[#E4DDD0] bg-[#F6F3ED] p-7">
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`size-4 ${
                          i < r.rating
                            ? "fill-[#A6603D] text-[#A6603D]"
                            : "fill-[#E4DDD0] text-[#E4DDD0]"
                        }`}
                      />
                    ))}
                  </div>
                  <blockquote className="mt-4 flex-1 leading-relaxed text-[#3A342A]">
                    “{r.body}”
                  </blockquote>
                  <figcaption className="mt-5 text-sm text-[#7A7263]">
                    <span className="text-[#232019]">{r.name}</span> · {r.product}
                  </figcaption>
                </figure>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Brand story ── */}
      <section id="story" className="scroll-mt-16 py-24 md:py-32">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <MotionReveal>
            <p className="text-sm tracking-[0.3em] text-[#A6603D]">OUR STORY</p>
            <h2 className="mt-5 font-[family-name:var(--font-yeobaek-serif)] text-3xl leading-snug text-[#232019] md:text-4xl">
              가득 찬 방보다
              <br />
              숨 쉴 틈이 있는 방
            </h2>
            <p className="mt-7 leading-loose text-[#5A5348]">
              여백은 ‘무엇을 더할까’가 아니라 ‘무엇을 비울까’에서 시작했습니다. 좋은
              물건 하나는 열 개의 장식보다 공간을 정돈합니다. 우리는 국내 소규모 공방과
              함께, 오래 쓸수록 정이 드는 물건을 만듭니다.
            </p>
            <a
              href="#shop"
              className="mt-9 inline-block bg-[#232019] px-8 py-3.5 text-sm tracking-[0.1em] text-[#F6F3ED] transition-colors hover:bg-[#3A342A]"
            >
              여백의 물건 만나기
            </a>
          </MotionReveal>
        </div>
      </section>
    </main>
  );
}
