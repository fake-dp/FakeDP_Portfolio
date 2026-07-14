"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faq } from "@/content/faq";

// FAQ 아코디언(03-8B). type="multiple"(다중 펼침), 첫 항목 defaultOpen.
export function FaqList() {
  const defaultOpen = faq
    .map((item, i) => (item.defaultOpen ? `item-${i}` : null))
    .filter((v): v is string => v !== null);

  return (
    <>
      <Accordion type="multiple" defaultValue={defaultOpen} className="max-w-prose">
        {faq.map((item, i) => (
          <AccordionItem key={item.q} value={`item-${i}`}>
            <AccordionTrigger className="text-left text-h4 text-neutral-900">
              {item.q}
            </AccordionTrigger>
            <AccordionContent className="text-body text-neutral-600">
              {item.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      {/* JS 비활성 폴백(03-8B, 04-12-4): 아코디언 토글 불가 시 답변 전체 노출 */}
      <noscript>
        <dl className="flex max-w-prose flex-col gap-6">
          {faq.map((item) => (
            <div key={item.q} className="flex flex-col gap-2 border-b border-border pb-6">
              <dt className="text-h4 text-neutral-900">{item.q}</dt>
              <dd className="text-body text-neutral-600">{item.a}</dd>
            </div>
          ))}
        </dl>
      </noscript>
    </>
  );
}
