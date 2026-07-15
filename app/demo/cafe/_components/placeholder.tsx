import { Camera } from "lucide-react";
import { cn } from "@/lib/utils";

// 카페 데모 이미지 자리. 실제 이미지 오면 <img className="h-full w-full object-cover">로 교체.
// tone: light(크림) / dark(에스프레소, 히어로 오버레이용).
export function Placeholder({
  className,
  label = "이미지",
  tone = "light",
}: {
  className?: string;
  label?: string;
  tone?: "light" | "dark";
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-2 overflow-hidden",
        tone === "dark" ? "bg-[#2B2420] text-[#8A7C68]" : "bg-[#E8E0D4] text-[#A2937B]",
        className,
      )}
    >
      <Camera className="size-6 opacity-60" strokeWidth={1.25} />
      <span className="text-[11px] uppercase tracking-[0.2em]">{label}</span>
    </div>
  );
}
