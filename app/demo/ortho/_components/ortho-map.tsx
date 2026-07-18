// 오시는 길 미니 약도(SVG). 메디컬 블루 톤.
export function OrthoMap({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 300" className={className} role="img" aria-label="세움 정형외과 약도">
      <rect width="400" height="300" fill="#EAF1FB" />

      {/* 큰 도로 */}
      <path d="M0 205 H400" stroke="#CFDDF0" strokeWidth="20" strokeLinecap="round" />
      <path d="M250 0 V300" stroke="#CFDDF0" strokeWidth="20" strokeLinecap="round" />
      <path d="M0 205 H400" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="9 11" />
      <path d="M250 0 V300" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="9 11" />

      {/* 블록 */}
      <rect x="28" y="34" width="150" height="120" rx="8" fill="#DCE7F6" />
      <text x="103" y="99" textAnchor="middle" fill="#8AA0C4" fontSize="12">테헤란로</text>

      {/* 지하철 라인 + 역 */}
      <path d="M300 300 L300 205 L400 205" fill="none" stroke="#1E63D6" strokeWidth="3.5" />
      <circle cx="300" cy="205" r="6.5" fill="#fff" stroke="#1E63D6" strokeWidth="3.5" />
      <text x="300" y="230" textAnchor="middle" fill="#41506A" fontSize="11">강남역 3번 출구</text>

      {/* 병원 위치 핀 */}
      <g transform="translate(168 150)">
        <circle r="30" fill="#1E63D6" opacity="0.12" />
        <path
          d="M0 -20 C 11 -20 20 -11 20 0 C 20 14 0 26 0 26 C 0 26 -20 14 -20 0 C -20 -11 -11 -20 0 -20 Z"
          fill="#1E63D6"
        />
        {/* 십자 */}
        <path d="M0 -9 V 5 M-7 -2 H7" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      </g>
      <text x="168" y="112" textAnchor="middle" fill="#123B7A" fontSize="14" style={{ fontWeight: 800 }}>
        세움 정형외과
      </text>
    </svg>
  );
}
