import { Section } from "@/components/common/section";
import { ContactView } from "@/components/contact/contact-view";
import { parseContactType } from "@/lib/contact-types";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Contact",
  description: "프로젝트 문의 — 폼 또는 오픈카톡·이메일로 편하게 연락 주세요.",
  path: "/contact",
});

// Contact(03-9). server shell: ?type을 S-4로 검증 후 폼 기본값으로 전달(잘못된 값 무시).
// Next 15+에서 searchParams는 Promise → await.
export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const { type } = await searchParams;
  const defaultType = parseContactType(type);

  return (
    <Section
      overline="CONTACT"
      title="문의하기"
      titleAs="h1"
      description="프로젝트, 편하게 물어보세요. 보통 하루 안에 회신드립니다."
    >
      <ContactView defaultType={defaultType} />
    </Section>
  );
}
