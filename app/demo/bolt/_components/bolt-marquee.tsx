// 청키 무한 마퀴(팝/에너지). CSS 애니메이션.
const WORDS = [
  "FRESH BREW",
  "TOO SWEET? NEVER",
  "OPEN LATE",
  "GOOD VIBES ONLY",
  "EXTRA SHOT",
  "STAY LOUD",
];

export function BoltMarquee() {
  const track = [...WORDS, ...WORDS];
  return (
    <div className="overflow-hidden border-y-[3px] border-[#111] bg-[#FF5FA2] py-3">
      <div className="flex w-max items-center gap-6 pr-6 [animation:boltmarquee_22s_linear_infinite]">
        {track.map((w, i) => (
          <span
            key={i}
            className="flex items-center gap-6 whitespace-nowrap font-[family-name:var(--font-bolt-display)] text-lg uppercase text-[#111]"
          >
            {w}
            <span className="text-[#FFFCF2]">★</span>
          </span>
        ))}
      </div>
      <style>{`@keyframes boltmarquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
    </div>
  );
}
