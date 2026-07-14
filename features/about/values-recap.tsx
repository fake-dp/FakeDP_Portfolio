import { Section } from "@/components/common/section";
import { values } from "@/content/values";

// 핵심 가치 재확인(03-3). Home 6가치를 About 맥락으로 짧게 — 이름만 재노출(중복 카피 회피).
export function AboutValuesRecap() {
  return (
    <Section overline="PRINCIPLES" title="매일 지키는 것들">
      <p className="mb-8 max-w-prose text-body-lg text-neutral-600">
        성장은 태도의 문제입니다. 아래 여섯 가지는 프로젝트마다 예외 없이 지키려는 기준입니다.
      </p>
      <ul className="flex flex-wrap gap-3">
        {values.map((v) => (
          <li
            key={v.name}
            className="rounded-full border border-border px-4 py-2 text-body-sm text-neutral-700"
          >
            {v.name}
          </li>
        ))}
      </ul>
    </Section>
  );
}
