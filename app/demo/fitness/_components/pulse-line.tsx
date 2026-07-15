// 라임 심박선 애니메이션(에너지 그래픽).
export function PulseLine({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 440 40"
      className={className}
      preserveAspectRatio="none"
      aria-hidden
    >
      <path
        d="M0,20 L150,20 L165,20 L176,6 L190,34 L202,20 L215,20 L226,13 L236,27 L246,20 L440,20"
        fill="none"
        stroke="#C7F73E"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          strokeDasharray: 460,
          strokeDashoffset: 460,
          animation: "pulsedraw 2.4s linear infinite",
        }}
      />
      <style>{`@keyframes pulsedraw{0%{stroke-dashoffset:460}55%{stroke-dashoffset:0}100%{stroke-dashoffset:-460}}`}</style>
    </svg>
  );
}
