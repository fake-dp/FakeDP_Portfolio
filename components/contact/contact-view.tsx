import { ContactChannels } from "./contact-channels";
import { ContactForm } from "./contact-form";
import type { ContactType } from "@/lib/contact-types";

// 03-9 레이아웃: 데스크톱 좌 채널 / 우 폼, 모바일 세로(채널 상단).
export function ContactView({ defaultType }: { defaultType?: ContactType }) {
  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-16">
      <div className="flex flex-col gap-5">
        <h2 className="text-h4 text-neutral-900">편한 채널로 연락 주세요</h2>
        <ContactChannels />
      </div>
      <div className="flex flex-col gap-5">
        <h2 className="text-h4 text-neutral-900">문의 폼</h2>
        <ContactForm defaultType={defaultType} />
      </div>
    </div>
  );
}
