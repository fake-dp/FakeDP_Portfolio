import Image from "next/image";
import { Phone, MapPin, Clock } from "lucide-react";
import { MotionReveal } from "@/components/common/motion-reveal";
import { EclatStats } from "./_components/eclat-stats";
import { SkinDiagnosis } from "./_components/skin-diagnosis";
import { BeforeAfterSlider } from "./_components/before-after-slider";
import { PackageBuilder } from "./_components/package-builder";
import { EclatBooking } from "./_components/eclat-booking";
import { EclatMap } from "./_components/eclat-map";

const PROCEDURES = [
  { no: "01", name: "레이저 토닝", desc: "색소·잡티를 선택적으로 분해해 맑고 균일한 톤으로." },
  { no: "02", name: "울쎄라 · 써마지", desc: "진피·SMAS층까지 열을 전달하는 리프팅." },
  { no: "03", name: "보톡스 · 필러", desc: "표정 주름은 완화, 볼륨은 자연스럽게." },
  { no: "04", name: "스킨부스터", desc: "속부터 채우는 수분·재생 프로그램." },
  { no: "05", name: "여드름 · 모공", desc: "피지·염증을 진정하고 모공을 촘촘하게." },
  { no: "06", name: "안티에이징", desc: "피부 나이를 되돌리는 종합 맞춤 케어." },
];

const RESULTS = [
  { label: "색소 개선", sub: "레이저 토닝 · 3회" },
  { label: "V라인 리프팅", sub: "울쎄라 · 1회" },
  { label: "모공 · 트러블", sub: "복합 케어 · 5회" },
];

const FACILITY = [
  { name: "프리미엄 레이저 장비", sub: "피부 상태별 맞춤 시술", photo: "/demo/eclat/eclat-fac-1.jpg" },
  { name: "1인 프라이빗 케어룸", sub: "편안하고 은밀한 관리 공간", photo: "/demo/eclat/eclat-fac-2.jpg" },
  { name: "회복 라운지", sub: "시술 후 진정·휴식 공간", photo: "/demo/eclat/eclat-fac-3.jpg" },
];

export default function EclatPage() {
  return (
    <main>
      {/* ── Hero (full-bleed campaign) ── */}
      <section className="relative flex min-h-screen items-end overflow-hidden">
        <Image
          src="/demo/eclat/eclat-hero.jpg"
          alt="ÉCLAT 브랜드 비주얼"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[70%_30%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#16120E] via-[#16120E]/55 to-[#16120E]/25" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#16120E]/70 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-24 pt-40">
          <MotionReveal>
            <p className="mb-6 text-sm tracking-[0.45em] text-[#C8A96B]">PREMIUM SKIN &amp; ANTI-AGING</p>
            <h1 className="font-[family-name:var(--font-eclat-serif)] text-6xl leading-[1.12] text-[#F2EBE0] md:text-8xl md:leading-[1.08]">
              피부가 가장
              <br />
              빛나는 순간.
            </h1>
            <p className="mt-8 max-w-md leading-relaxed text-[#D8CFC0]">
              색소·리프팅·안티에이징까지. 정밀하게 진단하고, 당신에게 꼭 맞는 프로그램을 설계합니다.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href="#diagnosis"
                className="bg-[#C8A96B] px-8 py-3.5 text-center text-sm tracking-[0.1em] text-[#16120E] transition-colors hover:bg-[#d8bd82]"
              >
                내 피부 진단하기
              </a>
              <a
                href="#booking"
                className="border border-[#F2EBE0]/30 px-8 py-3.5 text-center text-sm tracking-[0.1em] text-[#F2EBE0] transition-colors hover:border-[#C8A96B]"
              >
                상담 예약
              </a>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="border-y border-[#322A20] bg-[#1A1610] py-14 md:py-16">
        <div className="mx-auto max-w-5xl px-6">
          <EclatStats />
        </div>
      </section>

      {/* ── Signature ── */}
      <section id="signature" className="scroll-mt-20 py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-14 text-center">
            <p className="mb-4 text-sm tracking-[0.3em] text-[#C8A96B]">SIGNATURE</p>
            <h2 className="font-[family-name:var(--font-eclat-serif)] text-4xl text-[#F2EBE0] md:text-5xl">
              시그니처 프로그램
            </h2>
          </MotionReveal>
          <div className="grid gap-px overflow-hidden border border-[#2A231B] bg-[#2A231B] sm:grid-cols-2 lg:grid-cols-3">
            {PROCEDURES.map((p) => (
              <MotionReveal key={p.no}>
                <div className="group flex h-full flex-col gap-3 bg-[#16120E] p-9 transition-colors hover:bg-[#1E1913]">
                  <span className="font-[family-name:var(--font-eclat-serif)] text-2xl text-[#5A4C36] transition-colors group-hover:text-[#C8A96B]">
                    {p.no}
                  </span>
                  <h3 className="font-[family-name:var(--font-eclat-serif)] text-2xl text-[#F2EBE0]">
                    {p.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#A99E8D]">{p.desc}</p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Diagnosis (experience) ── */}
      <section id="diagnosis" className="scroll-mt-20 border-y border-[#322A20] bg-[#1A1610] py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-14 text-center">
            <p className="mb-4 text-sm tracking-[0.3em] text-[#C8A96B]">SKIN DIAGNOSIS</p>
            <h2 className="font-[family-name:var(--font-eclat-serif)] text-4xl text-[#F2EBE0] md:text-5xl">
              1분 피부 진단
            </h2>
            <p className="mt-4 text-[#A99E8D]">몇 가지 질문으로 피부 나이와 맞춤 프로그램을 확인하세요.</p>
          </MotionReveal>
          <MotionReveal>
            <SkinDiagnosis />
          </MotionReveal>
        </div>
      </section>

      {/* ── Results (drag slider + cases) ── */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid items-center gap-12 md:grid-cols-[minmax(0,440px)_1fr]">
            <MotionReveal>
              <BeforeAfterSlider src="/demo/eclat/eclat-hero.jpg" className="aspect-[4/5] w-full" />
              <p className="mt-3 text-center text-xs tracking-[0.2em] text-[#7C7365]">
                ← 드래그해서 확인하세요 →
              </p>
            </MotionReveal>
            <MotionReveal delay={0.1}>
              <p className="mb-4 text-sm tracking-[0.3em] text-[#C8A96B]">RESULTS</p>
              <h2 className="font-[family-name:var(--font-eclat-serif)] text-4xl leading-snug text-[#F2EBE0] md:text-5xl">
                변화는
                <br />
                드래그 한 번으로.
              </h2>
              <p className="mt-6 max-w-md leading-relaxed text-[#C3B8A6]">
                칙칙하고 지친 피부에서 맑고 빛나는 피부로. ÉCLAT의 케어가 만드는 실제 변화를 직접
                비교해 보세요.
              </p>

              {/* 실제 사례 전후 (컴팩트) */}
              <div className="mt-8 space-y-3">
                {RESULTS.map((r, i) => (
                  <div key={r.label} className="overflow-hidden border border-[#2A231B] bg-[#1A1610]">
                    <div className="relative aspect-[1080/220] w-full">
                      <Image
                        src={`/demo/eclat/eclat-result-${i + 1}.jpg`}
                        alt={`${r.label} 전후`}
                        fill
                        sizes="(max-width: 768px) 100vw, 560px"
                        className="object-cover"
                      />
                      <span className="absolute bottom-2 left-3 text-xs tracking-wide text-[#F2EBE0] drop-shadow">
                        {r.label} · {r.sub}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* ── Director ── */}
      <section id="doctors" className="scroll-mt-20 border-y border-[#322A20] bg-[#1A1610] py-24 md:py-32">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-[420px_1fr]">
          <MotionReveal>
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[380px] overflow-hidden">
              <Image
                src="/demo/eclat/eclat-doc.jpg"
                alt="서은채 대표원장"
                fill
                sizes="(max-width: 768px) 100vw, 420px"
                className="object-cover"
              />
            </div>
          </MotionReveal>
          <MotionReveal delay={0.1}>
            <p className="mb-4 text-sm tracking-[0.3em] text-[#C8A96B]">DIRECTOR</p>
            <h2 className="font-[family-name:var(--font-eclat-serif)] text-4xl leading-snug text-[#F2EBE0] md:text-5xl">
              &ldquo;유행이 아니라,
              <br />
              당신의 피부에 맞춰서.&rdquo;
            </h2>
            <p className="mt-6 leading-relaxed text-[#C3B8A6]">
              같은 시술도 피부 상태에 따라 결과가 달라집니다. ÉCLAT는 정밀 진단으로 지금 필요한
              것만 제안하고, 과하지 않게, 자연스럽게 빛나는 피부를 함께 만듭니다.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["피부과 전문의", "대한피부과학회 정회원", "레이저·안티에이징 전문"].map((c) => (
                <span key={c} className="border border-[#3E3527] px-3 py-1.5 text-sm text-[#C3B8A6]">
                  {c}
                </span>
              ))}
            </div>
            <p className="mt-6 font-[family-name:var(--font-eclat-serif)] text-xl text-[#F2EBE0]">
              대표원장 <span className="text-[#C8A96B]">서은채</span>
            </p>
          </MotionReveal>
        </div>
      </section>

      {/* ── Facility ── */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-14 text-center">
            <p className="mb-4 text-sm tracking-[0.3em] text-[#C8A96B]">CLINIC</p>
            <h2 className="font-[family-name:var(--font-eclat-serif)] text-4xl text-[#F2EBE0] md:text-5xl">
              프리미엄 공간
            </h2>
          </MotionReveal>
          <div className="grid gap-6 md:grid-cols-3">
            {FACILITY.map((f) => (
              <MotionReveal key={f.name}>
                <div>
                  <div className="relative aspect-[16/11] w-full overflow-hidden">
                    <Image
                      src={f.photo}
                      alt={f.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <h3 className="mt-4 font-[family-name:var(--font-eclat-serif)] text-lg text-[#F2EBE0]">
                    {f.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#A99E8D]">{f.sub}</p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Package Builder ── */}
      <section className="border-t border-[#322A20] bg-[#1A1610] py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-14 text-center">
            <p className="mb-4 text-sm tracking-[0.3em] text-[#C8A96B]">BUILD YOUR CARE</p>
            <h2 className="font-[family-name:var(--font-eclat-serif)] text-4xl text-[#F2EBE0] md:text-5xl">
              나만의 케어 패키지
            </h2>
            <p className="mt-4 text-[#A99E8D]">원하는 시술을 담아 나만의 구성과 예상 견적을 확인하세요.</p>
          </MotionReveal>
          <MotionReveal>
            <PackageBuilder />
          </MotionReveal>
        </div>
      </section>

      {/* ── Booking ── */}
      <section id="booking" className="scroll-mt-20 py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-14 text-center">
            <p className="mb-4 text-sm tracking-[0.3em] text-[#C8A96B]">RESERVATION</p>
            <h2 className="font-[family-name:var(--font-eclat-serif)] text-4xl text-[#F2EBE0] md:text-5xl">
              상담 예약
            </h2>
            <p className="mt-4 text-[#A99E8D]">관심 시술과 시간을 선택하시면 코디네이터가 안내해 드립니다.</p>
          </MotionReveal>
          <MotionReveal>
            <EclatBooking />
          </MotionReveal>
        </div>
      </section>

      {/* ── Location ── */}
      <section id="location" className="scroll-mt-20 py-24 md:py-32">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-6 md:grid-cols-2">
          <MotionReveal>
            <p className="mb-4 text-sm tracking-[0.3em] text-[#C8A96B]">LOCATION</p>
            <h2 className="font-[family-name:var(--font-eclat-serif)] text-4xl text-[#F2EBE0] md:text-5xl">
              오시는 길
            </h2>
            <dl className="mt-8 space-y-5">
              <Row icon={<MapPin className="size-4 text-[#C8A96B]" />} k="주소">
                서울 강남구 압구정로 000, 3층 (압구정로데오역 2분)
              </Row>
              <Row icon={<Clock className="size-4 text-[#C8A96B]" />} k="진료시간">
                매일 10:00 – 19:00 · 목요일 야간 21:00까지 · 일요일 휴진
              </Row>
              <Row icon={<Phone className="size-4 text-[#C8A96B]" />} k="대표전화">
                <a href="tel:0212345678" className="text-[#F2EBE0]">
                  02-1234-5678
                </a>
              </Row>
            </dl>
          </MotionReveal>
          <MotionReveal delay={0.1}>
            <EclatMap className="aspect-[4/3] w-full overflow-hidden border border-[#322A20]" />
          </MotionReveal>
        </div>
      </section>
    </main>
  );
}

function Row({ icon, k, children }: { icon: React.ReactNode; k: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-[#2A231B] pt-4">
      <dt className="flex items-center gap-1.5 text-sm tracking-wide text-[#8F8574]">
        {icon}
        {k}
      </dt>
      <dd className="mt-1.5 leading-relaxed text-[#F2EBE0]">{children}</dd>
    </div>
  );
}
