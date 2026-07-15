// 무한 흐르는 마퀴 티커(움직임). CSS 애니메이션.
export function Marquee({ items }: { items: string[] }) {
  const track = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-[#0E0E11] py-5">
      <div className="flex w-max items-center gap-12 pr-12 [animation:fitmarquee_26s_linear_infinite]">
        {track.map((it, i) => (
          <span
            key={i}
            className="flex items-center gap-12 whitespace-nowrap font-[family-name:var(--font-fitness)] text-xl uppercase tracking-wide text-white/30 md:text-2xl"
          >
            {it}
            <span className="text-[#C7F73E]">✦</span>
          </span>
        ))}
      </div>
      <style>{`@keyframes fitmarquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
    </div>
  );
}
