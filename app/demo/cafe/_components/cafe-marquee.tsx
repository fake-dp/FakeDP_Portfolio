// 차분한 세리프 티커(카페 톤에 맞춘 느린 마퀴). CSS 애니메이션.
const WORDS = [
  "SINGLE ORIGIN",
  "SLOW BREW",
  "DAILY ROAST",
  "SEOUL SEONGSU",
  "SPECIALTY COFFEE",
  "HAND DRIP",
];

export function CafeMarquee() {
  const track = [...WORDS, ...WORDS];
  return (
    <div className="overflow-hidden border-y border-[#E3D9C8] bg-[#EFE7D8] py-4">
      <div className="flex w-max items-center gap-10 pr-10 [animation:cafemarquee_44s_linear_infinite]">
        {track.map((w, i) => (
          <span
            key={i}
            className="flex items-center gap-10 whitespace-nowrap font-serif text-base tracking-[0.28em] text-[#8B5E3C]"
          >
            {w}
            <span className="text-[#C9A06A]">✦</span>
          </span>
        ))}
      </div>
      <style>{`@keyframes cafemarquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
    </div>
  );
}
