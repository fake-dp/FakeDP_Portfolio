// 반응형 목업 프레임(04-9). 통일된 프레임(border+radius). 실제 스크린샷 전엔 회색 placeholder.
// Phase 6에서 next/image(ImageWithFallback)로 교체 가능.
export function DeviceFrame({ label }: { label: string; src?: string; alt?: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border">
      <div className="flex aspect-video items-center justify-center bg-neutral-100">
        <span className="text-caption text-neutral-400">{label} · 미리보기 준비 중</span>
      </div>
    </div>
  );
}
