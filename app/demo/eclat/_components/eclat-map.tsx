// 오시는 길 미니 약도(SVG). 다크 + 골드 톤.
export function EclatMap({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 300" className={className} role="img" aria-label="ÉCLAT 약도">
      <rect width="400" height="300" fill="#1E1913" />
      <path d="M0 200 H400" stroke="#2E271D" strokeWidth="18" strokeLinecap="round" />
      <path d="M248 0 V300" stroke="#2E271D" strokeWidth="18" strokeLinecap="round" />
      <path d="M0 200 H400" stroke="#3E3527" strokeWidth="1.5" strokeDasharray="8 10" />
      <path d="M248 0 V300" stroke="#3E3527" strokeWidth="1.5" strokeDasharray="8 10" />
      <rect x="30" y="34" width="150" height="120" rx="6" fill="#241E17" />
      <text x="105" y="99" textAnchor="middle" fill="#6E634F" fontSize="12">압구정로</text>

      <path d="M300 300 L300 200 L400 200" fill="none" stroke="#C8A96B" strokeWidth="3" />
      <circle cx="300" cy="200" r="6.5" fill="#16120E" stroke="#C8A96B" strokeWidth="3" />
      <text x="300" y="226" textAnchor="middle" fill="#A99E8D" fontSize="11">압구정로데오역 2분</text>

      <g transform="translate(166 148)">
        <circle r="30" fill="#C8A96B" opacity="0.14" />
        <path
          d="M0 -20 C 11 -20 20 -11 20 0 C 20 14 0 26 0 26 C 0 26 -20 14 -20 0 C -20 -11 -11 -20 0 -20 Z"
          fill="#C8A96B"
        />
        <circle cy="0" r="6" fill="#16120E" />
      </g>
      <text
        x="166"
        y="110"
        textAnchor="middle"
        fill="#F2EBE0"
        fontSize="14"
        style={{ letterSpacing: 2 }}
      >
        ÉCLAT
      </text>
    </svg>
  );
}
