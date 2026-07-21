// 상세 블록 1: 프로젝트 소개.
export function CaseIntro({ intro }: { intro: string }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-overline uppercase text-neutral-500">소개</h2>
      <p className="max-w-prose text-body-lg text-neutral-700">{intro}</p>
    </section>
  );
}
