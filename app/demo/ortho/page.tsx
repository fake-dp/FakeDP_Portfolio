import Image from "next/image";
import {
  Activity,
  Bone,
  Hand,
  PersonStanding,
  Stethoscope,
  Syringe,
  ShieldCheck,
  Scan,
  HeartPulse,
  Clock,
  Phone,
  MapPin,
  CalendarDays,
  ArrowRight,
} from "lucide-react";
import { MotionReveal } from "@/components/common/motion-reveal";
import { Booking } from "./_components/booking";
import { OrthoMap } from "./_components/ortho-map";

const CENTERS = [
  { icon: PersonStanding, name: "척추 클리닉", desc: "목·허리 디스크, 협착증, 좌골신경통" },
  { icon: Bone, name: "관절 클리닉", desc: "무릎·어깨·고관절, 오십견, 관절염" },
  { icon: Activity, name: "스포츠 손상", desc: "인대·연골 손상, 근육·힘줄 파열" },
  { icon: Stethoscope, name: "골절·외상", desc: "골절, 탈구, 인대 손상 응급 처치" },
  { icon: Hand, name: "도수·재활치료", desc: "1:1 도수치료, 물리치료, 운동재활" },
  { icon: Syringe, name: "비수술 클리닉", desc: "주사치료, 체외충격파, 신경차단술" },
];

const STRENGTHS = [
  { icon: ShieldCheck, title: "비수술 우선 치료", desc: "꼭 필요한 경우가 아니면 수술 대신 보존적 치료를 먼저 권합니다." },
  { icon: Scan, title: "정밀 진단", desc: "MRI·초음파·디지털 X-ray로 통증의 원인을 정확히 찾습니다." },
  { icon: HeartPulse, title: "1:1 맞춤 재활", desc: "치료사가 상태에 맞춰 재활을 설계하고 회복까지 함께합니다." },
  { icon: Clock, title: "당일 진료·검사", desc: "예약 후 대기를 줄이고, 진단과 치료를 하루에 진행합니다." },
];

const DOCTORS = [
  { name: "김세움 대표원장", spec: "정형외과 전문의 · 척추", career: "前 대학병원 척추센터 · 척추내시경 다수", photo: "/demo/ortho/ortho-doc-1.jpg" },
  { name: "이관절 원장", spec: "정형외과 전문의 · 관절/스포츠", career: "관절경·스포츠의학 세부전공", photo: "/demo/ortho/ortho-doc-2.jpg" },
  { name: "박재활 원장", spec: "재활의학과 전문의 · 도수/재활", career: "도수치료·통증재활 전문", photo: "/demo/ortho/ortho-doc-3.jpg" },
];

const FACILITY = [
  { name: "영상진단실", desc: "MRI · 디지털 X-ray · 초음파", photo: "/demo/ortho/ortho-fac-1.jpg" },
  { name: "재활치료실", desc: "도수치료 · 운동재활 · 물리치료", photo: "/demo/ortho/ortho-fac-2.jpg" },
  { name: "편안한 대기 공간", desc: "넓고 쾌적한 회복 중심 공간", photo: "/demo/ortho/ortho-fac-3.jpg" },
];

export default function OrthoPage() {
  return (
    <main>
      {/* ── Hero ── */}
      <section className="bg-gradient-to-b from-[#F4F8FD] to-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
          <MotionReveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#E9F1FC] px-3 py-1 text-sm font-medium text-[#1E63D6]">
              <HeartPulse className="size-4" /> 척추·관절 비수술 클리닉
            </span>
            <h1 className="mt-5 text-4xl font-black leading-[1.25] tracking-tight md:text-5xl md:leading-[1.25]">
              정확한 진단부터.
              <br />
              <span className="text-[#1E63D6]">바르게 서는</span> 하루로.
            </h1>
            <p className="mt-5 max-w-md text-[#5B6B84] md:text-lg">
              통증의 원인을 정밀하게 찾고, 수술보다 회복을 먼저 생각합니다. 척추·관절·스포츠손상,
              세움 정형외과와 함께하세요.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#booking"
                className="flex items-center justify-center gap-2 rounded-lg bg-[#1E63D6] px-7 py-3.5 font-bold text-white transition-colors hover:bg-[#1751B8]"
              >
                <CalendarDays className="size-5" /> 온라인 예약
              </a>
              <a
                href="tel:0212345678"
                className="flex items-center justify-center gap-2 rounded-lg border border-[#D6E2F1] px-7 py-3.5 font-bold text-[#16233B] transition-colors hover:border-[#1E63D6] hover:text-[#1E63D6]"
              >
                <Phone className="size-5" /> 전화 상담
              </a>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.1}>
            <div className="relative">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl">
                <Image
                  src="/demo/ortho/hero.jpg"
                  alt="세움 정형외과 진료 모습"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              {/* 진료시간 카드 오버레이 */}
              <div className="absolute -bottom-5 -left-2 hidden rounded-2xl border border-[#E3ECF6] bg-white p-4 shadow-[0_20px_50px_-24px_rgba(18,59,122,0.4)] sm:block">
                <p className="flex items-center gap-2 text-sm font-bold">
                  <Clock className="size-4 text-[#1E63D6]" /> 오늘 진료
                </p>
                <p className="mt-1 text-sm text-[#5B6B84]">09:00 – 18:30 · 점심 13–14시</p>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* ── Centers ── */}
      <section id="centers" className="scroll-mt-16 py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-12 text-center">
            <p className="mb-3 font-bold tracking-[0.2em] text-[#1E63D6]">CLINIC</p>
            <h2 className="text-3xl font-black md:text-4xl">진료 안내</h2>
            <p className="mt-4 text-[#5B6B84]">어디가 불편하신가요? 증상에 맞는 클리닉을 확인하세요.</p>
          </MotionReveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CENTERS.map((c, i) => (
              <MotionReveal key={c.name} delay={(i % 3) * 0.06}>
                <div className="group flex h-full flex-col gap-3 rounded-2xl border border-[#E3ECF6] bg-white p-7 transition-all hover:-translate-y-1 hover:border-[#B9CEEA] hover:shadow-[0_20px_40px_-28px_rgba(18,59,122,0.4)]">
                  <span className="grid size-12 place-items-center rounded-xl bg-[#E9F1FC] text-[#1E63D6] transition-colors group-hover:bg-[#1E63D6] group-hover:text-white">
                    <c.icon className="size-6" />
                  </span>
                  <h3 className="mt-1 text-xl font-black">{c.name}</h3>
                  <p className="text-sm leading-relaxed text-[#5B6B84]">{c.desc}</p>
                  <span className="mt-auto flex items-center gap-1 pt-2 text-sm font-bold text-[#1E63D6]">
                    자세히 <ArrowRight className="size-4" />
                  </span>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Strengths (about) ── */}
      <section id="about" className="scroll-mt-16 bg-[#123B7A] py-20 text-white md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-12">
            <p className="mb-3 font-bold tracking-[0.2em] text-[#8FB4EC]">WHY SEUM</p>
            <h2 className="text-3xl font-black md:text-4xl">
              통증의 원인부터,
              <br className="sm:hidden" /> 회복까지 함께합니다
            </h2>
          </MotionReveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STRENGTHS.map((s, i) => (
              <MotionReveal key={s.title} delay={(i % 4) * 0.06}>
                <div className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
                  <span className="grid size-11 place-items-center rounded-xl bg-[#1E63D6] text-white">
                    <s.icon className="size-6" />
                  </span>
                  <h3 className="mt-4 text-lg font-black">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{s.desc}</p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Doctors ── */}
      <section id="doctors" className="scroll-mt-16 py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-12 text-center">
            <p className="mb-3 font-bold tracking-[0.2em] text-[#1E63D6]">DOCTORS</p>
            <h2 className="text-3xl font-black md:text-4xl">의료진</h2>
            <p className="mt-4 text-[#5B6B84]">풍부한 임상 경험의 전문의가 진료합니다.</p>
          </MotionReveal>
          <div className="grid gap-6 md:grid-cols-3">
            {DOCTORS.map((d) => (
              <MotionReveal key={d.name}>
                <div className="overflow-hidden rounded-2xl border border-[#E3ECF6] bg-white">
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#E6EEF9]">
                    <Image
                      src={d.photo}
                      alt={`${d.name} 사진`}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-black">{d.name}</h3>
                    <p className="mt-1 text-sm font-medium text-[#1E63D6]">{d.spec}</p>
                    <p className="mt-3 text-sm leading-relaxed text-[#5B6B84]">{d.career}</p>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Facility ── */}
      <section id="facility" className="scroll-mt-16 bg-[#F4F8FD] py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <MotionReveal className="mb-12">
            <p className="mb-3 font-bold tracking-[0.2em] text-[#1E63D6]">FACILITY</p>
            <h2 className="text-3xl font-black md:text-4xl">시설 안내</h2>
          </MotionReveal>
          <div className="grid gap-6 md:grid-cols-3">
            {FACILITY.map((f) => (
              <MotionReveal key={f.name}>
                <div className="overflow-hidden rounded-2xl border border-[#E3ECF6] bg-white">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E6EEF9]">
                    <Image
                      src={f.photo}
                      alt={f.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-black">{f.name}</h3>
                    <p className="mt-1 text-sm text-[#5B6B84]">{f.desc}</p>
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
            <p className="mb-3 font-bold tracking-[0.2em] text-[#1E63D6]">RESERVATION</p>
            <h2 className="text-3xl font-black md:text-4xl">온라인 예약</h2>
            <p className="mt-4 text-[#5B6B84]">원하는 진료 항목과 시간을 골라 예약하세요.</p>
          </MotionReveal>
          <MotionReveal>
            <Booking />
          </MotionReveal>
        </div>
      </section>

      {/* ── Location ── */}
      <section id="location" className="scroll-mt-16 bg-[#F4F8FD] py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-6 md:grid-cols-2">
          <MotionReveal>
            <p className="mb-3 font-bold tracking-[0.2em] text-[#1E63D6]">LOCATION</p>
            <h2 className="text-3xl font-black md:text-4xl">진료시간 & 오시는 길</h2>

            <dl className="mt-8 space-y-4">
              <Row k="진료시간">
                평일 09:00 – 18:30 · 토요일 09:00 – 13:00
                <br />
                <span className="text-[#8A97AC]">점심 13:00 – 14:00 · 일·공휴일 휴진</span>
              </Row>
              <Row k="주소" icon={<MapPin className="size-4 text-[#1E63D6]" />}>
                서울 강남구 테헤란로 302, 5층 (강남역 3번 출구 3분)
              </Row>
              <Row k="대표전화" icon={<Phone className="size-4 text-[#1E63D6]" />}>
                <a href="tel:0212345678" className="font-bold text-[#123B7A]">
                  02-1234-5678
                </a>
              </Row>
            </dl>
          </MotionReveal>
          <MotionReveal delay={0.1}>
            <OrthoMap className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#E3ECF6]" />
          </MotionReveal>
        </div>
      </section>
    </main>
  );
}

function Row({ k, icon, children }: { k: string; icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="border-t border-[#E3ECF6] pt-4">
      <dt className="flex items-center gap-1.5 text-sm font-bold text-[#8A97AC]">
        {icon}
        {k}
      </dt>
      <dd className="mt-1.5 leading-relaxed text-[#16233B]">{children}</dd>
    </div>
  );
}
