// 오시는 길 미니 약도(SVG). 웜 화이트 + 코럴.
export function LingoMap({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 300" className={className} role="img" aria-label="링고 약도">
      <rect width="400" height="300" fill="#F3EEE4" />
      <path d="M0 195 H400" stroke="#E4DBCB" strokeWidth="20" strokeLinecap="round" />
      <path d="M250 0 V300" stroke="#E4DBCB" strokeWidth="20" strokeLinecap="round" />
      <path d="M0 195 H400" stroke="#CFC3AD" strokeWidth="1.5" strokeDasharray="8 10" />
      <path d="M250 0 V300" stroke="#CFC3AD" strokeWidth="1.5" strokeDasharray="8 10" />
      <rect x="30" y="36" width="150" height="120" rx="6" fill="#EAE2D2" />
      <text x="105" y="100" textAnchor="middle" fill="#B0A88F" fontSize="12">강남대로</text>

      <path d="M312 300 L312 195 L400 195" fill="none" stroke="#EE6A4D" strokeWidth="3" />
      <circle cx="312" cy="195" r="6.5" fill="#F3EEE4" stroke="#EE6A4D" strokeWidth="3" />
      <text x="312" y="221" textAnchor="middle" fill="#8A8272" fontSize="11">강남역 4번 출구 3분</text>

      <g transform="translate(168 145)">
        <circle r="30" fill="#EE6A4D" opacity="0.15" />
        <path
          d="M0 -20 C 11 -20 20 -11 20 0 C 20 14 0 26 0 26 C 0 26 -20 14 -20 0 C -20 -11 -11 -20 0 -20 Z"
          fill="#EE6A4D"
        />
        <circle cy="0" r="6" fill="#F3EEE4" />
      </g>
      <text x="168" y="108" textAnchor="middle" fill="#22283B" fontSize="15" fontWeight="700">
        Lingo
      </text>
    </svg>
  );
}
