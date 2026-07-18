"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Concern = { id: string; name: string; program: string; desc: string; care: string[] };

const CONCERNS: Concern[] = [
  { id: "pigment", name: "색소·잡티", program: "레이저 토닝", desc: "멜라닌을 선택적으로 분해해 맑고 균일한 톤으로.", care: ["기미·잡티", "색소침착", "톤 개선"] },
  { id: "pore", name: "모공·여드름", program: "모공·트러블 클리닉", desc: "피지·염증을 진정시키고 모공을 촘촘하게.", care: ["넓은 모공", "여드름", "여드름 흉터"] },
  { id: "elastic", name: "탄력·처짐", program: "울쎄라·써마지 리프팅", desc: "진피·SMAS층까지 열을 전달해 리프팅.", care: ["처진 라인", "탄력 저하", "이중턱"] },
  { id: "wrinkle", name: "주름", program: "보톡스·필러", desc: "표정 주름은 완화하고 볼륨은 자연스럽게.", care: ["미간·눈가", "팔자주름", "볼륨"] },
  { id: "glow", name: "칙칙함·건조", program: "스킨부스터", desc: "피부 속부터 수분·재생 성분을 채웁니다.", care: ["물광", "속건조", "재생"] },
  { id: "redness", name: "홍조·붉음", program: "혈관 레이저", desc: "확장된 혈관을 선택적으로 진정시킵니다.", care: ["안면 홍조", "붉은 자국", "민감성"] },
];

export function SkinFinder() {
  const [sel, setSel] = useState("elastic");
  const c = CONCERNS.find((x) => x.id === sel)!;

  return (
    <div className="grid gap-8 md:grid-cols-[1fr_1.1fr]">
      {/* 고민 선택 */}
      <div>
        <p className="mb-4 text-sm tracking-[0.2em] text-[#8F8574]">어떤 고민이 있으세요?</p>
        <div className="grid grid-cols-2 gap-3">
          {CONCERNS.map((x) => (
            <button
              key={x.id}
              onClick={() => setSel(x.id)}
              className={cn(
                "border px-4 py-4 text-left text-sm transition-colors",
                sel === x.id
                  ? "border-[#C8A96B] bg-[#C8A96B]/10 text-[#F2EBE0]"
                  : "border-[#322A20] text-[#C3B8A6] hover:border-[#5A4C36]",
              )}
            >
              {x.name}
            </button>
          ))}
        </div>
      </div>

      {/* 추천 결과 */}
      <div className="flex flex-col justify-center border border-[#322A20] bg-[#1E1913] p-8">
        <p className="text-sm tracking-[0.2em] text-[#C8A96B]">RECOMMENDED</p>
        <h3 className="mt-3 font-[family-name:var(--font-eclat-serif)] text-3xl text-[#F2EBE0]">
          {c.program}
        </h3>
        <p className="mt-4 leading-relaxed text-[#C3B8A6]">{c.desc}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {c.care.map((k) => (
            <span key={k} className="border border-[#3E3527] px-3 py-1.5 text-sm text-[#C3B8A6]">
              {k}
            </span>
          ))}
        </div>
        <a
          href="#booking"
          className="mt-8 inline-flex items-center gap-2 self-start border-b border-[#C8A96B] pb-1 text-sm tracking-wide text-[#C8A96B]"
        >
          {c.program} 상담 예약 <ArrowRight className="size-4" />
        </a>
      </div>
    </div>
  );
}
