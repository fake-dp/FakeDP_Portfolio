// 스타일 지도(SVG). 더미 데모용 — 실제 주소 없이 디자인된 미니멀 맵.
// 실제 오픈 시 네이버/구글 지도 임베드나 정적 지도로 교체.
export function MiniMap({ className }: { className?: string }) {
  return (
    <div className={className}>
      <svg
        viewBox="0 0 400 300"
        role="img"
        aria-label="브루 스탠드 위치 약도"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* 배경 */}
        <rect width="400" height="300" fill="#241E1A" />

        {/* 블록(건물) */}
        <g fill="#2E2721">
          <rect x="24" y="24" width="120" height="70" rx="4" />
          <rect x="250" y="30" width="110" height="80" rx="4" />
          <rect x="40" y="150" width="90" height="90" rx="4" />
          <rect x="270" y="170" width="100" height="90" rx="4" />
        </g>

        {/* 큰 도로 */}
        <g stroke="#4A4038" strokeWidth="12" strokeLinecap="round">
          <line x1="0" y1="125" x2="400" y2="125" />
          <line x1="185" y1="0" x2="185" y2="300" />
        </g>
        {/* 대각선 대로 */}
        <line
          x1="-10"
          y1="300"
          x2="410"
          y2="70"
          stroke="#453B33"
          strokeWidth="14"
          strokeLinecap="round"
        />
        {/* 보조 도로 */}
        <g stroke="#3A322C" strokeWidth="5" strokeLinecap="round">
          <line x1="0" y1="235" x2="400" y2="235" />
          <line x1="80" y1="0" x2="80" y2="300" />
          <line x1="300" y1="0" x2="300" y2="300" />
        </g>

        {/* 위치 핀 */}
        <g transform="translate(212,120)">
          <ellipse cx="0" cy="20" rx="9" ry="3" fill="#00000055" />
          <path
            d="M0,-20 C-11,-20 -18,-11 -18,-3 C-18,9 0,22 0,22 C0,22 18,9 18,-3 C18,-11 11,-20 0,-20 Z"
            fill="#C9A06A"
          />
          <circle cx="0" cy="-3" r="6" fill="#241E1A" />
        </g>
        <text
          x="212"
          y="160"
          textAnchor="middle"
          fontSize="12"
          letterSpacing="2"
          fill="#E8DCC8"
          fontFamily="serif"
        >
          BREW STAND
        </text>
      </svg>
    </div>
  );
}
