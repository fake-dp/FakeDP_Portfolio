// 김이 피어오르는 커피잔 아이콘(브랜드 모티프). CSS 애니메이션으로 스팀 3가닥.
export function SteamCup({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 72" className={className} fill="none" aria-hidden>
      {/* 스팀 3가닥 */}
      {[
        { x: 24, delay: "0s" },
        { x: 32, delay: "0.6s" },
        { x: 40, delay: "1.2s" },
      ].map((s) => (
        <path
          key={s.x}
          d={`M${s.x} 22 C ${s.x - 5} 16 ${s.x + 5} 12 ${s.x} 6 C ${s.x - 5} 0 ${s.x + 5} -4 ${s.x} -8`}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          style={{
            animation: `cafesteam 3s ease-in-out ${s.delay} infinite`,
            transformOrigin: `${s.x}px 22px`,
          }}
        />
      ))}
      {/* 잔 */}
      <path
        d="M14 28 h30 v14 a12 12 0 0 1 -12 12 h-6 a12 12 0 0 1 -12 -12 z"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M44 32 h5 a6 6 0 0 1 0 12 h-5"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <style>{`@keyframes cafesteam{0%{opacity:0;transform:translateY(6px) scaleY(0.7)}40%{opacity:0.8}100%{opacity:0;transform:translateY(-8px) scaleY(1.15)}}`}</style>
    </svg>
  );
}
