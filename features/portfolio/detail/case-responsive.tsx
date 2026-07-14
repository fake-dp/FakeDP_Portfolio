import { DeviceFrame } from "@/components/common/device-frame";

// 상세 블록 5: 반응형(설명 + 3-디바이스 미리보기).
export function CaseResponsive({ responsive }: { responsive: string }) {
  return (
    <section className="flex flex-col gap-4">
      <p className="text-overline uppercase text-neutral-400">반응형</p>
      <p className="max-w-prose text-body text-neutral-700">{responsive}</p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <DeviceFrame label="Desktop" />
        <DeviceFrame label="Tablet" />
        <DeviceFrame label="Mobile" />
      </div>
    </section>
  );
}
