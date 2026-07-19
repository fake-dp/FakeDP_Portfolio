import {
  ShieldCheck,
  Zap,
  Palette,
  Gauge,
  MonitorSmartphone,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { Section } from "@/components/common/section";
import { MotionStagger } from "@/components/common/motion-stagger";
import { values } from "@/content/values";

// 아이콘 이름 → 컴포넌트 매핑. 04-9: lucide 단일, 아이콘 배경 배지 금지.
const ICONS: Record<string, LucideIcon> = {
  ShieldCheck,
  Zap,
  Palette,
  Gauge,
  MonitorSmartphone,
  Wrench,
};

// 핵심 가치 6종(03-2). 다크 섹션(Hero 아래 강력한 대비). 데스크톱 3×2 / 태블릿 2 / 모바일 1.
export function ValueGrid() {
  return (
    <Section
      tone="dark"
      overline="WHY FOLIOPUS"
      title="작은 차이가 신뢰를 만듭니다."
    >
      <MotionStagger className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {values.map((v) => {
          const Icon = ICONS[v.icon] ?? ShieldCheck;
          return (
            <div
              key={v.name}
              className="flex flex-col gap-3 rounded-card border border-white/10 bg-white/[0.03] p-6 md:p-8"
            >
              <Icon className="size-6 text-white" strokeWidth={1.5} />
              <h3 className="text-h4 text-white">{v.name}</h3>
              <p className="text-body-sm text-neutral-400">{v.desc}</p>
            </div>
          );
        })}
      </MotionStagger>
    </Section>
  );
}
