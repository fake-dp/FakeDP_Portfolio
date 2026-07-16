// 오시는 길 미니 지도(SVG). 세이지·그레이지 톤의 미니멀 일러스트.
export function SuumMap({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 300" className={className} role="img" aria-label="SUUM 스튜디오 약도">
      <rect width="400" height="300" fill="#EAE6DD" />

      {/* 공원(초록 블록) */}
      <rect x="24" y="30" width="120" height="96" rx="10" fill="#DDE0D3" />
      <text x="84" y="84" textAnchor="middle" fill="#9AA286" fontSize="12" letterSpacing="1">
        작은 공원
      </text>

      {/* 도로 */}
      <path d="M0 190 H400" stroke="#D6D0C3" strokeWidth="16" strokeLinecap="round" />
      <path d="M232 0 V300" stroke="#D6D0C3" strokeWidth="16" strokeLinecap="round" />
      <path d="M0 190 H400" stroke="#EFECE4" strokeWidth="2" strokeDasharray="8 10" />
      <path d="M232 0 V300" stroke="#EFECE4" strokeWidth="2" strokeDasharray="8 10" />

      {/* 지하철 라인 + 역 */}
      <path d="M300 300 L300 232 L400 232" fill="none" stroke="#9AA286" strokeWidth="3" />
      <circle cx="300" cy="232" r="6" fill="#F2EFE9" stroke="#78826A" strokeWidth="3" />
      <text x="300" y="258" textAnchor="middle" fill="#8A857A" fontSize="11">
        안국역 5분
      </text>

      {/* 스튜디오 위치 핀 */}
      <g transform="translate(150 150)">
        <circle r="30" fill="#78826A" opacity="0.14" />
        <path
          d="M0 -20 C 11 -20 20 -11 20 0 C 20 14 0 26 0 26 C 0 26 -20 14 -20 0 C -20 -11 -11 -20 0 -20 Z"
          fill="#78826A"
        />
        <circle cy="0" r="6" fill="#F2EFE9" />
      </g>
      <text
        x="150"
        y="112"
        textAnchor="middle"
        fill="#33302A"
        fontSize="15"
        letterSpacing="3"
        style={{ fontWeight: 700 }}
      >
        SUUM
      </text>
    </svg>
  );
}
