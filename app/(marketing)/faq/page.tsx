import { Section } from "@/components/common/section";
import { CtaBand } from "@/components/common/cta-band";
import { FaqList } from "@/features/faq/faq-list";
import { ROUTES } from "@/lib/routes";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "FAQ",
  description: "제작 기간·수정·유지보수·소통 방식 등 자주 묻는 질문.",
  path: "/faq",
});

// FAQ(03-8B). 아코디언 + CtaBand.
export default function FaqPage() {
  return (
    <>
      <Section overline="FAQ" title="자주 묻는 질문" titleAs="h1">
        <FaqList />
      </Section>
      <CtaBand
        title="더 궁금한 게 있으신가요?"
        primary={{ label: "문의하기", href: ROUTES.contact }}
      />
    </>
  );
}
