import Image from "next/image";
import { AtSign } from "lucide-react";
import { MotionReveal } from "@/components/common/motion-reveal";
import { MenuBoard } from "./_components/menu-board";
import { Gallery } from "./_components/gallery";
import { Reservation } from "./_components/reservation";
import { MiniMap } from "./_components/mini-map";
import { CafeStatus } from "./_components/cafe-status";
import { CafeMarquee } from "./_components/cafe-marquee";
import { CafeStats } from "./_components/cafe-stats";
import { BeanStore } from "./_components/bean-store";
import { SteamCup } from "./_components/steam-cup";

const REVIEWS = [
  { q: "동네에 이런 카페가 생겨서 행복해요. 콜드브루가 진짜 맛있어요.", a: "김O민" },
  { q: "공간이 너무 편안해서 오래 앉아있게 돼요. 작업하기도 좋아요.", a: "이O서" },
  { q: "원두 사서 집에서도 내려 마시는데 향이 확실히 다르네요.", a: "박O준" },
];

// 갤러리와 겹치지 않게 새 3컷(latte/dessert/storefront) 우선 + hero
const FEED = [
  "/demo/cafe/feed-1.jpg",
  "/demo/cafe/feed-2.jpg",
  "/demo/cafe/feed-3.jpg",
  "/demo/cafe/hero.jpg",
  "/demo/cafe/gallery-space.jpg",
  "/demo/cafe/gallery-beans.jpg",
];

export default function CafeDemoPage() {
  return (
    <main>
      {/* ── Hero ── */}
      <section className="relative h-[88vh] min-h-[560px] w-full overflow-hidden">
        {/* Ken Burns: 배경이 아주 천천히 확대되며 살아있는 느낌 */}
        <div className="absolute inset-0 [animation:cafekenburns_24s_ease-in-out_infinite_alternate]">
          <Image
            src="/demo/cafe/hero.jpg"
            alt="브루 스탠드 매장에서 커피를 내리는 바리스타"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#2B2420]/55 via-[#2B2420]/25 to-[#2B2420]/80" />

        {/* 상단: 라이브 영업 상태 + 오늘의 원두 */}
        <div className="relative z-10 mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-6 pt-24">
          <CafeStatus variant="light" />
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/15 px-3 py-1.5 text-xs text-[#F7F3EC] backdrop-blur-sm">
            <SteamCup className="size-4 text-[#E8DCC8]" />
            오늘의 원두 · 에티오피아 예가체프
          </span>
        </div>

        <div className="relative z-10 mx-auto flex h-[calc(100%-6rem)] max-w-6xl flex-col items-start justify-end px-6 pb-20">
          <p className="mb-4 text-sm tracking-[0.35em] text-[#E8DCC8]">SEOUL · SPECIALTY COFFEE</p>
          <h1 className="max-w-3xl font-serif text-5xl leading-[1.05] tracking-tight text-[#F7F3EC] md:text-8xl">
            매일, 정성으로
            <br />
            내린 한 잔
          </h1>
          <p className="mt-6 max-w-md text-[#E8DCC8]/90 md:text-lg">
            직접 로스팅한 원두와 천천히 머무는 공간. 브루 스탠드에서 하루의 여백을 채워보세요.
          </p>
        </div>
        <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-[11px] uppercase tracking-[0.3em] text-[#E8DCC8]/70">
          Scroll
        </div>
        <style>{`@keyframes cafekenburns{from{transform:scale(1)}to{transform:scale(1.09)}}`}</style>
      </section>

      {/* ── Marquee ── */}
      <CafeMarquee />

      {/* ── Manifesto ── */}
      <section className="mx-auto max-w-4xl px-6 py-24 text-center md:py-36">
        <MotionReveal>
          <p className="mb-6 text-sm tracking-[0.3em] text-[#8B5E3C]">OUR PHILOSOPHY</p>
          <p className="font-serif text-3xl leading-[1.4] tracking-tight text-[#2B2420] md:text-5xl md:leading-[1.35]">
            서두르지 않습니다.
            <br />
            좋은 커피는 기다림에서 완성된다고 믿으니까요.
          </p>
        </MotionReveal>
      </section>

      {/* ── Stats ── */}
      <section className="border-y border-[#E3D9C8] bg-[#F7F3EC] py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-6">
          <MotionReveal>
            <CafeStats />
          </MotionReveal>
        </div>
      </section>

      {/* ── Signature ── */}
      <section className="bg-[#EFE7D8] py-24 md:py-32">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-12">
          <MotionReveal className="md:col-span-7">
            <div className="group relative aspect-[5/4] overflow-hidden rounded-3xl">
              <Image
                src="/demo/cafe/signature.jpg"
                alt="시그니처 브라운 슈가 밀크 브루"
                fill
                sizes="(max-width: 768px) 100vw, 55vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </MotionReveal>
          <MotionReveal className="md:col-span-5" delay={0.1}>
            <p className="mb-4 text-sm tracking-[0.3em] text-[#8B5E3C]">01 — SIGNATURE</p>
            <h2 className="font-serif text-4xl leading-tight text-[#2B2420] md:text-5xl">
              이 계절의 한 잔
            </h2>
            <p className="mt-5 text-[#5C5347] md:text-lg">
              계절마다 가장 잘 어울리는 원두와 레시피로, 지금 이 순간에만 만날 수 있는 한 잔을
              준비합니다.
            </p>
            <p className="mt-6 font-serif text-2xl text-[#8B5E3C]">브라운 슈가 밀크 브루</p>
          </MotionReveal>
        </div>
      </section>

      {/* ── Menu (interactive) ── */}
      <section id="menu" className="scroll-mt-20 py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-14">
            <p className="mb-4 text-sm tracking-[0.3em] text-[#8B5E3C]">02 — MENU</p>
            <h2 className="font-serif text-4xl text-[#2B2420] md:text-5xl">메뉴</h2>
          </MotionReveal>
          <MotionReveal>
            <MenuBoard />
          </MotionReveal>
        </div>
      </section>

      {/* ── Gallery (lightbox) ── */}
      <section className="bg-[#EFE7D8] py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-14">
            <p className="mb-4 text-sm tracking-[0.3em] text-[#8B5E3C]">03 — GALLERY</p>
            <h2 className="font-serif text-4xl text-[#2B2420] md:text-5xl">공간과 순간</h2>
          </MotionReveal>
          <MotionReveal>
            <Gallery />
          </MotionReveal>
        </div>
      </section>

      {/* ── Beans (원두 판매) ── */}
      <section id="beans" className="scroll-mt-20 py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-14 flex items-end justify-between">
            <div>
              <p className="mb-4 text-sm tracking-[0.3em] text-[#8B5E3C]">04 — BEANS</p>
              <h2 className="font-serif text-4xl text-[#2B2420] md:text-5xl">원두 스토어</h2>
            </div>
            <span className="hidden text-sm text-[#7A7060] md:block">250g · 전국 택배</span>
          </MotionReveal>
          <MotionReveal>
            <BeanStore />
          </MotionReveal>
        </div>
      </section>

      {/* ── About ── */}
      <section id="about" className="scroll-mt-20 bg-[#EFE7D8] py-24 md:py-32">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-12">
          <MotionReveal className="md:col-span-5" delay={0.1}>
            <p className="mb-4 text-sm tracking-[0.3em] text-[#8B5E3C]">05 — ABOUT</p>
            <h2 className="font-serif text-4xl leading-tight text-[#2B2420] md:text-5xl">
              천천히 머무는 공간
            </h2>
            <p className="mt-5 text-[#5C5347] md:text-lg">
              브루 스탠드는 빠르게 지나치는 곳이 아니라 잠시 머무는 곳입니다. 직접 로스팅한
              원두와 정갈한 공간에서, 커피 한 잔의 여유를 나눕니다.
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-[#D8CDBA] pt-8">
              <div>
                <dt className="text-sm text-[#A2937B]">Roasting</dt>
                <dd className="font-serif text-lg text-[#2B2420]">매일 아침</dd>
              </div>
              <div>
                <dt className="text-sm text-[#A2937B]">Origin</dt>
                <dd className="font-serif text-lg text-[#2B2420]">싱글 오리진</dd>
              </div>
            </dl>
          </MotionReveal>
          <MotionReveal className="md:col-span-7">
            <div className="group relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image
                src="/demo/cafe/about.jpg"
                alt="창가 자리가 있는 카페 공간"
                fill
                sizes="(max-width: 768px) 100vw, 55vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* ── Reservation / Pickup (interactive) ── */}
      <section id="reserve" className="scroll-mt-20 py-24 md:py-32">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2 md:gap-16">
          <MotionReveal>
            <p className="mb-4 text-sm tracking-[0.3em] text-[#8B5E3C]">06 — VISIT</p>
            <h2 className="font-serif text-4xl leading-tight text-[#2B2420] md:text-5xl">
              방문 예약 &<br />픽업 주문
            </h2>
            <p className="mt-5 text-[#5C5347] md:text-lg">
              편한 시간에 자리를 예약하거나, 미리 주문하고 기다림 없이 픽업하세요.
            </p>
            <p className="mt-6 text-sm text-[#A2937B]">* 데모용 폼 — 실제 접수되지 않습니다.</p>
          </MotionReveal>
          <MotionReveal delay={0.1}>
            <Reservation />
          </MotionReveal>
        </div>
      </section>

      {/* ── Reviews ── */}
      <section className="bg-[#EFE7D8] py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-14">
            <p className="mb-4 text-sm tracking-[0.3em] text-[#8B5E3C]">07 — REVIEWS</p>
            <h2 className="font-serif text-4xl text-[#2B2420] md:text-5xl">손님들의 이야기</h2>
          </MotionReveal>
          <div className="grid gap-6 md:grid-cols-3">
            {REVIEWS.map((r, i) => (
              <MotionReveal key={r.a} delay={i * 0.08}>
                <figure className="flex h-full flex-col justify-between gap-6 rounded-3xl border border-[#D8CDBA] bg-[#FBF8F2] p-8">
                  <blockquote className="font-serif text-lg leading-relaxed text-[#2B2420]">
                    “{r.q}”
                  </blockquote>
                  <figcaption className="text-sm text-[#8B5E3C]">— {r.a}</figcaption>
                </figure>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Instagram feed ── */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-14 flex items-end justify-between">
            <div>
              <p className="mb-4 text-sm tracking-[0.3em] text-[#8B5E3C]">08 — INSTAGRAM</p>
              <h2 className="font-serif text-4xl text-[#2B2420] md:text-5xl">@brew.stand</h2>
            </div>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 text-sm text-[#8B5E3C] hover:underline md:flex"
            >
              <AtSign className="size-4" /> 팔로우
            </a>
          </MotionReveal>
          <div className="grid grid-cols-3 gap-3 md:grid-cols-6">
            {FEED.map((src, i) => (
              <a
                key={i}
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square overflow-hidden rounded-xl"
                aria-label="인스타그램 게시물"
              >
                <Image src={src} alt="" fill sizes="(max-width: 768px) 33vw, 16vw" className="object-cover" />
                <span className="absolute inset-0 flex items-center justify-center bg-[#2B2420]/0 text-[#F7F3EC] opacity-0 transition-all duration-300 group-hover:bg-[#2B2420]/40 group-hover:opacity-100">
                  <AtSign className="size-6" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Location ── */}
      <section id="location" className="scroll-mt-20 bg-[#2B2420] py-24 text-[#F7F3EC] md:py-32">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2">
          <MotionReveal>
            <p className="mb-4 text-sm tracking-[0.3em] text-[#C9A06A]">09 — LOCATION</p>
            <h2 className="font-serif text-4xl md:text-5xl">오시는 길</h2>
            <dl className="mt-8 flex flex-col gap-6">
              <div className="flex flex-col gap-1">
                <dt className="text-sm tracking-wide text-[#8A7C68]">주소</dt>
                <dd className="text-lg">서울 성동구 성수이로7길 24, 1층</dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-sm tracking-wide text-[#8A7C68]">전화</dt>
                <dd className="text-lg">
                  <a href="tel:0212345678" className="transition-colors hover:text-[#C9A06A]">
                    02-1234-5678
                  </a>
                </dd>
              </div>
              <div className="flex flex-col gap-2">
                <dt className="text-sm tracking-wide text-[#8A7C68]">영업시간</dt>
                <dd className="text-lg">매일 08:00 – 22:00 (연중무휴)</dd>
                <CafeStatus variant="light" className="mt-1 w-fit" />
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-sm tracking-wide text-[#8A7C68]">인스타그램</dt>
                <dd className="text-lg">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#C9A06A]"
                  >
                    @brew.stand
                  </a>
                </dd>
              </div>
            </dl>
          </MotionReveal>
          <MotionReveal delay={0.1}>
            <MiniMap className="aspect-[4/3] w-full overflow-hidden rounded-3xl border border-white/10" />
          </MotionReveal>
        </div>
      </section>
    </main>
  );
}
