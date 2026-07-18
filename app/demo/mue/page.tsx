import Image from "next/image";
import { MapPin, Clock, Phone, Star, Scissors, Sparkles } from "lucide-react";
import { MotionReveal } from "@/components/common/motion-reveal";
import { SalonBooking } from "./_components/salon-booking";
import { WorkGallery } from "./_components/work-gallery";
import { DESIGNERS, SERVICES, dur, won } from "./_components/data";

const REVIEWS = [
  { name: "정*빈", menu: "펌 · 서지안 디자이너", body: "머릿결 상하지 않게 자연스럽게 해주셔서 손질이 너무 편해요. 벌써 세 번째 방문이에요." },
  { name: "김*서", menu: "아트 네일 · 하늘 아티스트", body: "원하는 무드 보여드리니까 딱 맞게 디자인해주셨어요. 지속력도 좋고 아트가 예뻐요." },
  { name: "이*원", menu: "컬러 · 이레 디자이너", body: "탈색 없이도 원하는 애쉬 톤 만들어주셔서 감동. 두피 자극도 적었어요." },
];

export default function MuePage() {
  const hair = SERVICES.filter((s) => s.field === "hair");
  const nail = SERVICES.filter((s) => s.field === "nail");

  return (
    <main>
      {/* ── Hero ── */}
      <section className="relative -mt-16 overflow-hidden pt-16">
        <div className="mx-auto max-w-6xl px-6 pb-10 pt-16 text-center md:pt-24">
          <MotionReveal>
            <p className="text-sm tracking-[0.5em] text-[#7A5A6E]">HAIR &amp; NAIL SALON</p>
            <h1 className="mt-6 font-[family-name:var(--font-mue-serif)] text-6xl leading-[1.05] text-[#2A2224] md:text-8xl">
              Complete
              <br />
              your mood.
            </h1>
            <p className="mx-auto mt-7 max-w-md leading-relaxed text-[#6E6266]">
              머리끝부터 손끝까지, 오늘의 당신을 완성하는 곳. 원하는 디자이너와 함께
              가장 나다운 무드를 찾아드립니다.
            </p>
            <a
              href="#booking"
              className="mt-9 inline-block rounded-full bg-[#2A2224] px-9 py-3.5 text-sm tracking-wide text-white transition-colors hover:bg-[#3D3134]"
            >
              디자이너 예약하기
            </a>
          </MotionReveal>
        </div>
        {/* wide image band */}
        <MotionReveal>
          <div className="mx-auto max-w-6xl px-6">
            <div className="relative aspect-[16/8] w-full overflow-hidden rounded-3xl bg-[#EADFE2]">
              <Image
                src="/demo/mue/hero.jpg"
                alt="MUÉ 살롱"
                fill
                priority
                sizes="(max-width: 1152px) 100vw, 1104px"
                className="object-cover"
              />
            </div>
          </div>
        </MotionReveal>
      </section>

      {/* ── Menu ── */}
      <section id="menu" className="scroll-mt-16 py-24 md:py-32">
        <div className="mx-auto max-w-5xl px-6">
          <MotionReveal className="mb-14 text-center">
            <p className="mb-3 text-sm tracking-[0.3em] text-[#7A5A6E]">MENU</p>
            <h2 className="font-[family-name:var(--font-mue-serif)] text-4xl text-[#2A2224] md:text-5xl">
              시술 안내
            </h2>
            <p className="mt-4 text-[#8A7C80]">가격은 디자이너·길이·상태에 따라 달라질 수 있어요.</p>
          </MotionReveal>

          <div className="grid gap-12 md:grid-cols-2">
            <MotionReveal>
              <MenuColumn icon={<Scissors className="size-5" />} title="Hair" services={hair} />
            </MotionReveal>
            <MotionReveal delay={0.1}>
              <MenuColumn icon={<Sparkles className="size-5" />} title="Nail" services={nail} />
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* ── Designers ── */}
      <section id="designers" className="scroll-mt-16 border-y border-[#E4D9DC] bg-[#EFE5E8] py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-14 text-center">
            <p className="mb-3 text-sm tracking-[0.3em] text-[#7A5A6E]">DESIGNERS</p>
            <h2 className="font-[family-name:var(--font-mue-serif)] text-4xl text-[#2A2224] md:text-5xl">
              디자이너
            </h2>
            <p className="mt-4 text-[#8A7C80]">각자의 무드가 뚜렷한 전문가들이 함께합니다.</p>
          </MotionReveal>
          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
            {DESIGNERS.map((d) => (
              <MotionReveal key={d.id}>
                <div className="overflow-hidden rounded-2xl bg-white">
                  <div className="relative aspect-[3/4] w-full bg-[#EDE3E6]">
                    <Image src={d.photo} alt={d.name} fill sizes="(max-width:768px) 50vw, 25vw" className="object-cover" />
                  </div>
                  <div className="p-4">
                    <p className="text-xs tracking-[0.2em] text-[#7A5A6E]">{d.role}</p>
                    <p className="mt-1 font-[family-name:var(--font-mue-serif)] text-2xl text-[#2A2224]">{d.name}</p>
                    <p className="mt-1 text-xs text-[#9A8B90]">{d.specialty} · {d.years}</p>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Gallery ── */}
      <section id="gallery" className="scroll-mt-16 py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-12 text-center">
            <p className="mb-3 text-sm tracking-[0.3em] text-[#7A5A6E]">GALLERY</p>
            <h2 className="font-[family-name:var(--font-mue-serif)] text-4xl text-[#2A2224] md:text-5xl">
              작품 갤러리
            </h2>
            <p className="mt-4 text-[#8A7C80]">MUÉ가 완성한 무드를 둘러보세요.</p>
          </MotionReveal>
          <WorkGallery />
        </div>
      </section>

      {/* ── Booking ── */}
      <section id="booking" className="scroll-mt-16 border-y border-[#E4D9DC] bg-[#EFE5E8] py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-12 text-center">
            <p className="mb-3 text-sm tracking-[0.3em] text-[#7A5A6E]">RESERVATION</p>
            <h2 className="font-[family-name:var(--font-mue-serif)] text-4xl text-[#2A2224] md:text-5xl">
              디자이너 예약
            </h2>
            <p className="mt-4 text-[#8A7C80]">원하는 디자이너와 시술, 시간을 골라 예약하세요.</p>
          </MotionReveal>
          <SalonBooking />
        </div>
      </section>

      {/* ── Reviews ── */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-12 text-center">
            <p className="mb-3 text-sm tracking-[0.3em] text-[#7A5A6E]">REVIEWS</p>
            <h2 className="font-[family-name:var(--font-mue-serif)] text-4xl text-[#2A2224] md:text-5xl">
              방문 후기
            </h2>
          </MotionReveal>
          <div className="grid gap-6 md:grid-cols-3">
            {REVIEWS.map((r) => (
              <MotionReveal key={r.name}>
                <figure className="flex h-full flex-col rounded-2xl border border-[#E4D9DC] bg-white p-7">
                  <div className="flex gap-0.5 text-[#7A5A6E]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="size-4 fill-[#7A5A6E] text-[#7A5A6E]" />
                    ))}
                  </div>
                  <blockquote className="mt-4 flex-1 leading-relaxed text-[#413539]">“{r.body}”</blockquote>
                  <figcaption className="mt-5 text-sm text-[#9A8B90]">
                    <span className="text-[#2A2224]">{r.name}</span> · {r.menu}
                  </figcaption>
                </figure>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Location ── */}
      <section id="location" className="scroll-mt-16 border-t border-[#E4D9DC] bg-[#EFE5E8] py-24 md:py-32">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-6 md:grid-cols-2">
          <MotionReveal>
            <p className="mb-3 text-sm tracking-[0.3em] text-[#7A5A6E]">LOCATION</p>
            <h2 className="font-[family-name:var(--font-mue-serif)] text-4xl text-[#2A2224] md:text-5xl">
              오시는 길
            </h2>
            <dl className="mt-8 space-y-5">
              <Row icon={<MapPin className="size-4 text-[#7A5A6E]" />} k="주소">
                서울 성동구 성수이로 00, 2층 (성수역 3번 출구 5분)
              </Row>
              <Row icon={<Clock className="size-4 text-[#7A5A6E]" />} k="영업시간">
                화–일 11:00–21:00 · 월요일 휴무 · 예약제 운영
              </Row>
              <Row icon={<Phone className="size-4 text-[#7A5A6E]" />} k="전화">
                <a href="tel:020000000" className="text-[#2A2224]">02-000-0000</a>
              </Row>
            </dl>
          </MotionReveal>
          <MotionReveal delay={0.1}>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#E4D9DC] bg-[#E7DBDF]">
              <div className="absolute inset-0 grid place-items-center text-[#B4A5AA]">
                <MapPin className="size-8" strokeWidth={1.2} />
              </div>
              <span className="absolute bottom-3 left-3 rounded-full bg-white/80 px-3 py-1 text-xs text-[#6E6266]">
                성수동 · MUÉ Salon
              </span>
            </div>
          </MotionReveal>
        </div>
      </section>
    </main>
  );
}

function MenuColumn({
  icon,
  title,
  services,
}: {
  icon: React.ReactNode;
  title: string;
  services: typeof SERVICES;
}) {
  return (
    <div>
      <div className="mb-6 flex items-center gap-2 border-b border-[#2A2224] pb-4 text-[#2A2224]">
        {icon}
        <h3 className="font-[family-name:var(--font-mue-serif)] text-2xl">{title}</h3>
      </div>
      <ul className="space-y-5">
        {services.map((s) => (
          <li key={s.id} className="flex items-baseline justify-between gap-4">
            <div>
              <p className="text-[#2A2224]">{s.name}</p>
              <p className="mt-0.5 text-xs text-[#9A8B90]">{s.desc} · {dur(s.duration)}</p>
            </div>
            <span className="shrink-0 font-[family-name:var(--font-mue-serif)] text-lg text-[#7A5A6E]">
              {won(s.price)}~
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Row({ icon, k, children }: { icon: React.ReactNode; k: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-[#E4D9DC] pt-4">
      <dt className="flex items-center gap-1.5 text-sm tracking-wide text-[#8A7C80]">
        {icon}
        {k}
      </dt>
      <dd className="mt-1.5 leading-relaxed text-[#2A2224]">{children}</dd>
    </div>
  );
}
