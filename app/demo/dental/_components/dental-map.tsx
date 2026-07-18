// 오시는 길 미니 약도(SVG). 틸·화이트 톤.
export function DentalMap({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 300" className={className} role="img" aria-label="바른이 치과 약도">
      <rect width="400" height="300" fill="#EAF6F4" />
      <path d="M0 205 H400" stroke="#CFEAE5" strokeWidth="20" strokeLinecap="round" />
      <path d="M250 0 V300" stroke="#CFEAE5" strokeWidth="20" strokeLinecap="round" />
      <path d="M0 205 H400" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="9 11" />
      <path d="M250 0 V300" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="9 11" />
      <rect x="28" y="34" width="150" height="120" rx="10" fill="#DCF0EC" />
      <text x="103" y="99" textAnchor="middle" fill="#7FB8B0" fontSize="12">월드컵로</text>

      <path d="M300 300 L300 205 L400 205" fill="none" stroke="#12B3A6" strokeWidth="3.5" />
      <circle cx="300" cy="205" r="6.5" fill="#fff" stroke="#12B3A6" strokeWidth="3.5" />
      <text x="300" y="230" textAnchor="middle" fill="#4A5957" fontSize="11">망원역 2번 출구</text>

      <g transform="translate(168 150)">
        <circle r="30" fill="#12B3A6" opacity="0.14" />
        <path
          d="M0 -20 C 11 -20 20 -11 20 0 C 20 14 0 26 0 26 C 0 26 -20 14 -20 0 C -20 -11 -11 -20 0 -20 Z"
          fill="#12B3A6"
        />
        <circle cy="0" r="6" fill="#EAF6F4" />
      </g>
      <text x="168" y="112" textAnchor="middle" fill="#0E9488" fontSize="14" style={{ fontWeight: 800 }}>
        바른이 치과
      </text>
    </svg>
  );
}
