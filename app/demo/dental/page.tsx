import Image from "next/image";
import {
  ShieldCheck,
  Receipt,
  Moon,
  Clock,
  Phone,
  MapPin,
  CalendarDays,
  Sparkles,
} from "lucide-react";
import { MotionReveal } from "@/components/common/motion-reveal";
import { ToothChart } from "./_components/tooth-chart";
import { CostEstimator } from "./_components/cost-estimator";
import { DentalBooking } from "./_components/dental-booking";
import { DentalMap } from "./_components/dental-map";

const TRUST = [
  { icon: ShieldCheck, t: "과잉진료 없음", s: "꼭 필요한 치료만" },
  { icon: Receipt, t: "비용 미리 안내", s: "치료 전 투명하게" },
  { icon: Moon, t: "야간·주말 진료", s: "퇴근 후에도 편하게" },
];

const PROMISE = [
  { no: "01", title: "필요한 치료만 권합니다", desc: "당장 필요하지 않은 치료는 권하지 않아요. 지켜봐도 되는 건 지켜봅니다." },
  { no: "02", title: "비용을 먼저 알려드려요", desc: "치료 전에 예상 비용을 투명하게 설명하고, 동의 후에 진행합니다." },
  { no: "03", title: "충분히 설명합니다", desc: "왜 이 치료가 필요한지, 대안은 없는지 이해될 때까지 설명해요." },
  { no: "04", title: "덜 아프게, 편안하게", desc: "무통 마취와 세심한 진료로 치과 공포를 줄입니다." },
];

const CARE = [
  { name: "충치·신경치료", desc: "초기 충치부터 신경치료, 크라운까지" },
  { name: "임플란트", desc: "정밀 진단 기반 임플란트·뼈이식" },
  { name: "치아교정", desc: "투명교정·부분교정 상담" },
  { name: "심미치료", desc: "라미네이트·치아 미백" },
  { name: "사랑니·구강외과", desc: "사랑니 발치, 잇몸 치료" },
  { name: "소아·예방", desc: "정기검진·불소도포·실란트" },
];

const DOCTORS = [
  { name: "정바름 대표원장", spec: "치과 전문의 · 임플란트/구강외과", photo: "/demo/dental/dental-doc-1.jpg" },
  { name: "김고운 원장", spec: "치과교정과 · 투명교정", photo: "/demo/dental/dental-doc-2.jpg" },
];

const FACILITY = [
  { name: "편안한 1인 진료실", desc: "프라이버시를 지키는 독립 공간" },
  { name: "철저한 소독·감염관리", desc: "멸균 시스템으로 안심 진료" },
  { name: "밝은 대기 공간", desc: "아이도 편안한 라운지" },
];

export default function DentalPage() {
  return (
    <main>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F1F7F5] to-[#FBFAF6]">
        <div className="mx-auto max-w-4xl px-6 pt-20 pb-8 text-center md:pt-28">
          <MotionReveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#E4F6F3] px-4 py-1.5 text-sm font-bold text-[#0E9488]">
              <Sparkles className="size-4" /> 정직한 진료, 투명한 비용
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.25] tracking-tight md:text-6xl md:leading-[1.2]">
              겁나지 않는 치과,
              <br />
              <span className="text-[#12B3A6]">정직한</span> 치과.
            </h1>
            <p className="mx-auto mt-5 max-w-lg text-[#5D6B69] md:text-lg">
              과잉진료 없이 꼭 필요한 치료만. 비용은 미리, 설명은 충분히. 온 가족이 편하게 다니는
              동네 치과입니다.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href="#booking"
                className="flex items-center justify-center gap-2 rounded-full bg-[#12B3A6] px-7 py-3.5 font-bold text-white transition-colors hover:bg-[#0E9488]"
              >
                <CalendarDays className="size-5" /> 진료 예약
              </a>
              <a
                href="#check"
                className="flex items-center justify-center gap-2 rounded-full border border-[#CFE0DC] bg-white px-7 py-3.5 font-bold transition-colors hover:border-[#12B3A6] hover:text-[#0E9488]"
              >
                치아 자가진단
              </a>
            </div>
          </MotionReveal>
        </div>

        {/* 히어로 이미지 + 신뢰 카드 오버랩 */}
        <div className="mx-auto max-w-5xl px-6 pb-20">
          <MotionReveal delay={0.1}>
            <div className="relative">
              <div className="relative aspect-[16/7] w-full overflow-hidden rounded-3xl">
                <Image
                  src="/demo/dental/dental-hero.jpg"
                  alt="바른이 치과 진료 모습"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 1000px"
                  className="object-cover"
                />
              </div>
              <div className="relative z-10 mx-auto mt-6 grid max-w-3xl gap-3 px-2 sm:-mt-10 sm:grid-cols-3">
                {TRUST.map((x) => (
                  <div
                    key={x.t}
                    className="flex items-center gap-3 rounded-2xl border border-[#E4EBE9] bg-white p-4 shadow-[0_16px_30px_-22px_rgba(18,179,166,0.5)]"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#E4F6F3] text-[#12B3A6]">
                      <x.icon className="size-5" />
                    </span>
                    <div>
                      <p className="text-sm font-bold">{x.t}</p>
                      <p className="text-xs text-[#93A29F]">{x.s}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* ── Promise ── */}
      <section id="promise" className="scroll-mt-16 py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-14 text-center">
            <p className="mb-3 font-bold tracking-[0.2em] text-[#12B3A6]">OUR PROMISE</p>
            <h2 className="text-3xl font-extrabold md:text-4xl">바른이의 네 가지 약속</h2>
          </MotionReveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROMISE.map((p, i) => (
              <MotionReveal key={p.no} delay={(i % 4) * 0.06}>
                <div className="flex h-full flex-col gap-3 rounded-3xl border border-[#E4EBE9] bg-white p-7">
                  <span className="text-2xl font-extrabold text-[#BFE3DE]">{p.no}</span>
                  <h3 className="text-lg font-extrabold leading-snug">{p.title}</h3>
                  <p className="text-sm leading-relaxed text-[#5D6B69]">{p.desc}</p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Tooth Chart ── */}
      <section id="check" className="scroll-mt-16 bg-[#F1F7F5] py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-12 text-center">
            <p className="mb-3 font-bold tracking-[0.2em] text-[#12B3A6]">SELF CHECK</p>
            <h2 className="text-3xl font-extrabold md:text-4xl">치아 자가진단</h2>
            <p className="mt-4 text-[#5D6B69]">불편한 부위를 선택하면 관련 증상과 진료를 안내해 드려요.</p>
          </MotionReveal>
          <MotionReveal>
            <ToothChart />
          </MotionReveal>
        </div>
      </section>

      {/* ── Care ── */}
      <section id="care" className="scroll-mt-16 py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-12 text-center">
            <p className="mb-3 font-bold tracking-[0.2em] text-[#12B3A6]">CARE</p>
            <h2 className="text-3xl font-extrabold md:text-4xl">진료 안내</h2>
          </MotionReveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CARE.map((c) => (
              <MotionReveal key={c.name}>
                <div className="group flex h-full items-start gap-4 rounded-3xl border border-[#E4EBE9] bg-white p-7 transition-colors hover:border-[#9FD8D1]">
                  <span className="mt-1 h-10 w-1.5 shrink-0 rounded-full bg-[#12B3A6]" />
                  <div>
                    <h3 className="text-lg font-extrabold">{c.name}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#5D6B69]">{c.desc}</p>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Cost ── */}
      <section id="cost" className="scroll-mt-16 bg-[#F1F7F5] py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-12 text-center">
            <p className="mb-3 font-bold tracking-[0.2em] text-[#12B3A6]">TRANSPARENT COST</p>
            <h2 className="text-3xl font-extrabold md:text-4xl">투명 진료비</h2>
            <p className="mt-4 text-[#5D6B69]">필요한 치료를 담으면 예상 비용 범위를 미리 알려드려요.</p>
          </MotionReveal>
          <MotionReveal>
            <CostEstimator />
          </MotionReveal>
        </div>
      </section>

      {/* ── Doctors ── */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-12 text-center">
            <p className="mb-3 font-bold tracking-[0.2em] text-[#12B3A6]">DOCTORS</p>
            <h2 className="text-3xl font-extrabold md:text-4xl">의료진</h2>
          </MotionReveal>
          <div className="mx-auto grid max-w-3xl gap-6 sm:grid-cols-2">
            {DOCTORS.map((d) => (
              <MotionReveal key={d.name}>
                <div className="overflow-hidden rounded-3xl border border-[#E4EBE9] bg-white">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAF6F4]">
                    <Image
                      src={d.photo}
                      alt={`${d.name} 사진`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-extrabold">{d.name}</h3>
                    <p className="mt-1 text-sm font-medium text-[#0E9488]">{d.spec}</p>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Facility ── */}
      <section className="bg-[#F1F7F5] py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-12 text-center">
            <p className="mb-3 font-bold tracking-[0.2em] text-[#12B3A6]">CLINIC</p>
            <h2 className="text-3xl font-extrabold md:text-4xl">편안하고 안전한 공간</h2>
          </MotionReveal>
          <div className="grid gap-6 md:grid-cols-3">
            {FACILITY.map((f) => (
              <MotionReveal key={f.name}>
                <div className="overflow-hidden rounded-3xl border border-[#E4EBE9] bg-white">
                  <LightImage className="aspect-[16/10] w-full" label={f.name} />
                  <div className="p-5">
                    <h3 className="font-extrabold">{f.name}</h3>
                    <p className="mt-1 text-sm text-[#5D6B69]">{f.desc}</p>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Booking ── */}
      <section id="booking" className="scroll-mt-16 py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-12 text-center">
            <p className="mb-3 font-bold tracking-[0.2em] text-[#12B3A6]">RESERVATION</p>
            <h2 className="text-3xl font-extrabold md:text-4xl">진료 예약</h2>
            <p className="mt-4 text-[#5D6B69]">야간·주말 진료도 있어요. 편한 시간에 예약하세요.</p>
          </MotionReveal>
          <MotionReveal>
            <DentalBooking />
          </MotionReveal>
        </div>
      </section>

      {/* ── Location ── */}
      <section id="location" className="scroll-mt-16 bg-[#F1F7F5] py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-6 md:grid-cols-2">
          <MotionReveal>
            <p className="mb-3 font-bold tracking-[0.2em] text-[#12B3A6]">LOCATION</p>
            <h2 className="text-3xl font-extrabold md:text-4xl">진료시간 & 오시는 길</h2>
            <dl className="mt-8 space-y-4">
              <Row icon={<Clock className="size-4 text-[#12B3A6]" />} k="진료시간">
                평일 10:00 – 19:00 · 토 10:00 – 14:00
                <br />
                <span className="text-[#93A29F]">야간진료 화·목 21:00까지 · 일·공휴일 휴진</span>
              </Row>
              <Row icon={<MapPin className="size-4 text-[#12B3A6]" />} k="주소">
                서울 마포구 월드컵로 100, 3층 (망원역 2번 출구 3분)
              </Row>
              <Row icon={<Phone className="size-4 text-[#12B3A6]" />} k="대표전화">
                <a href="tel:029876543" className="font-bold text-[#0E9488]">
                  02-987-6543
                </a>
              </Row>
            </dl>
          </MotionReveal>
          <MotionReveal delay={0.1}>
            <DentalMap className="aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#E4EBE9]" />
          </MotionReveal>
        </div>
      </section>
    </main>
  );
}

function LightImage({ className, label }: { className?: string; label: string }) {
  return (
    <div className={`grid place-items-center bg-gradient-to-br from-[#EAF6F4] to-[#DCF0EC] ${className ?? ""}`}>
      <span className="flex flex-col items-center gap-2 text-[#8FBFB8]">
        <svg viewBox="0 0 24 24" className="size-8" fill="currentColor" aria-hidden>
          <path d="M12 3c-3 0-4 1.5-6 1.5S3 4 3 8c0 4 1.5 6 2.5 9 .6 1.8 1.2 3 2 3s1-1.5 1.5-3 .7-3 1-3 .5 1.5 1 3S13.7 20 14.5 20s1.4-1.2 2-3c1-3 2.5-5 2.5-9 0-4-1-4.5-3-4.5S15 3 12 3Z" />
        </svg>
        <span className="text-xs font-medium">{label}</span>
      </span>
    </div>
  );
}

function Row({ icon, k, children }: { icon: React.ReactNode; k: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-[#E4EBE9] pt-4">
      <dt className="flex items-center gap-1.5 text-sm font-bold text-[#93A29F]">
        {icon}
        {k}
      </dt>
      <dd className="mt-1.5 leading-relaxed">{children}</dd>
    </div>
  );
}
