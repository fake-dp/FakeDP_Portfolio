// 오시는 길 미니 약도(SVG). 블러시 + 플럼 톤.
export function MueMap({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 300" className={className} role="img" aria-label="MUÉ 약도">
      <rect width="400" height="300" fill="#F0E8EA" />
      {/* 도로 */}
      <path d="M0 190 H400" stroke="#E2D4D9" strokeWidth="20" strokeLinecap="round" />
      <path d="M256 0 V300" stroke="#E2D4D9" strokeWidth="20" strokeLinecap="round" />
      <path d="M0 190 H400" stroke="#CBB9C0" strokeWidth="1.5" strokeDasharray="8 10" />
      <path d="M256 0 V300" stroke="#CBB9C0" strokeWidth="1.5" strokeDasharray="8 10" />
      {/* 블록 */}
      <rect x="30" y="36" width="150" height="118" rx="6" fill="#E7DBDF" />
      <text x="105" y="100" textAnchor="middle" fill="#B0A0A6" fontSize="12">
        성수이로
      </text>

      {/* 성수역 → 매장 경로 */}
      <path d="M300 300 L300 190 L400 190" fill="none" stroke="#7A5A6E" strokeWidth="3" />
      <circle cx="300" cy="190" r="6.5" fill="#F0E8EA" stroke="#7A5A6E" strokeWidth="3" />
      <text x="300" y="216" textAnchor="middle" fill="#8A7C80" fontSize="11">
        성수역 3번 출구 5분
      </text>

      {/* 마커 */}
      <g transform="translate(174 140)">
        <circle r="30" fill="#7A5A6E" opacity="0.14" />
        <path
          d="M0 -20 C 11 -20 20 -11 20 0 C 20 14 0 26 0 26 C 0 26 -20 14 -20 0 C -20 -11 -11 -20 0 -20 Z"
          fill="#7A5A6E"
        />
        <circle cy="0" r="6" fill="#F0E8EA" />
      </g>
      <text
        x="174"
        y="104"
        textAnchor="middle"
        fill="#2A2224"
        fontSize="14"
        style={{ letterSpacing: 2 }}
      >
        MUÉ
      </text>
    </svg>
  );
}
