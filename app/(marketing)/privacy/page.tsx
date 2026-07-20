import { Section } from "@/components/common/section";
import { SITE, CHANNELS } from "@/content/site";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "개인정보처리방침",
  description: `${SITE.name}의 개인정보 수집·이용·보관 및 정보주체 권리에 관한 안내.`,
  path: "/privacy",
});

const EFFECTIVE_DATE = "2026년 7월 20일";
const CONTACT_EMAIL = CHANNELS.email || "문의 폼(Contact)";

// 개인정보처리방침(법적 고지). 실제 수집 항목(문의 폼)·위탁(Vercel/Resend) 기준 표준 방침.
const SECTIONS: { heading: string; body: React.ReactNode }[] = [
  {
    heading: "1. 총칙",
    body: (
      <p>
        {SITE.name}(이하 &lsquo;운영자&rsquo;)는 이용자의 개인정보를 중요하게 생각하며,
        「개인정보 보호법」 등 관련 법령을 준수합니다. 본 방침은 운영자가 제공하는 웹사이트를 통해
        수집하는 개인정보의 항목과 이용 목적, 보관 및 파기, 이용자의 권리 등을 안내합니다.
      </p>
    ),
  },
  {
    heading: "2. 수집하는 개인정보 항목",
    body: (
      <>
        <p>운영자는 문의 상담을 위해 이용자가 직접 입력한 아래 정보를 수집합니다.</p>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>필수: 이름 또는 회사명, 연락 수단(이메일 또는 이용자가 지정한 연락 채널), 문의 내용</li>
          <li>선택: 문의 유형, 예산 범위</li>
        </ul>
        <p className="mt-3">
          또한 서비스 이용 과정에서 접속 통계 및 서비스 개선을 위해 방문 기록(페이지 조회수, 접속 기기·브라우저
          유형 등)이 익명으로 수집될 수 있습니다. 이 통계는 특정 개인을 식별하지 않으며 쿠키를 사용하지 않습니다.
        </p>
      </>
    ),
  },
  {
    heading: "3. 개인정보의 수집 및 이용 목적",
    body: (
      <ul className="list-disc space-y-1.5 pl-5">
        <li>문의에 대한 상담 및 응대, 연락 및 회신</li>
        <li>프로젝트 상담·견적 산정 및 진행에 관한 협의</li>
        <li>서비스 이용 현황 분석 및 웹사이트 개선</li>
      </ul>
    ),
  },
  {
    heading: "4. 개인정보의 보유 및 이용 기간",
    body: (
      <p>
        수집된 개인정보는 문의 상담 목적이 달성된 후 지체 없이 파기합니다. 다만 관계 법령에서 일정 기간
        보존을 요구하는 경우 해당 기간 동안 보관하며, 이용자가 열람·삭제를 요청하는 경우 즉시 처리합니다.
        방문 통계 등 익명 정보는 통계 목적에 한하여 보관됩니다.
      </p>
    ),
  },
  {
    heading: "5. 개인정보의 제3자 제공",
    body: (
      <p>
        운영자는 이용자의 개인정보를 본 방침에 명시한 목적 범위를 넘어 외부에 제공하지 않습니다. 다만
        법령에 근거하거나 수사기관의 적법한 요청이 있는 경우는 예외로 합니다.
      </p>
    ),
  },
  {
    heading: "6. 개인정보 처리의 위탁",
    body: (
      <>
        <p>
          운영자는 원활한 서비스 제공을 위해 아래와 같이 개인정보 처리 업무를 외부 전문 업체에 위탁하고
          있으며, 위탁 업체는 관련 법령에 따라 개인정보를 안전하게 관리합니다.
        </p>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>Vercel Inc. — 웹사이트 호스팅 및 접속 통계 분석</li>
          <li>Resend (Plus Five Five, Inc.) — 문의 내용의 이메일 전송</li>
        </ul>
      </>
    ),
  },
  {
    heading: "7. 이용자의 권리와 행사 방법",
    body: (
      <p>
        이용자는 언제든지 자신의 개인정보에 대한 열람·정정·삭제·처리정지를 요청할 수 있습니다. 요청은 아래
        개인정보 보호책임자에게 연락 주시면 지체 없이 조치합니다. 또한 이용자는 개인정보 수집·이용에 대한
        동의를 거부할 권리가 있으며, 이 경우 문의 접수가 제한될 수 있습니다.
      </p>
    ),
  },
  {
    heading: "8. 개인정보의 안전성 확보 조치",
    body: (
      <p>
        운영자는 개인정보의 안전한 처리를 위해 접근 권한 관리, 전송 구간 암호화(HTTPS) 등 합리적인 수준의
        기술적·관리적 보호 조치를 시행합니다.
      </p>
    ),
  },
  {
    heading: "9. 개인정보 보호책임자",
    body: (
      <>
        <p>개인정보 처리에 관한 문의·불만·피해 구제는 아래로 연락 주시기 바랍니다.</p>
        <ul className="mt-3 space-y-1.5">
          <li>개인정보 보호책임자: {SITE.name} 운영자</li>
          <li>연락처: {CONTACT_EMAIL}</li>
        </ul>
        <p className="mt-3">
          개인정보 침해에 관한 상담이 필요한 경우 개인정보침해신고센터(국번 없이 118), 대검찰청
          사이버수사과(1301), 경찰청 사이버수사국(182) 등에 문의하실 수 있습니다.
        </p>
      </>
    ),
  },
  {
    heading: "10. 개인정보처리방침의 변경",
    body: (
      <p>
        본 개인정보처리방침은 법령·서비스 변경 사항을 반영하기 위해 개정될 수 있으며, 변경 시 본 페이지를
        통해 공지합니다.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <Section overline="Legal" title="개인정보처리방침" titleAs="h1">
      <div className="max-w-2xl">
        <p className="mb-10 text-body-sm text-neutral-500">시행일: {EFFECTIVE_DATE}</p>
        <div className="flex flex-col gap-9">
          {SECTIONS.map((s) => (
            <section key={s.heading} className="flex flex-col gap-3">
              <h2 className="text-[17px] font-semibold text-neutral-900">{s.heading}</h2>
              <div className="text-body-sm leading-relaxed text-neutral-600">{s.body}</div>
            </section>
          ))}
        </div>
      </div>
    </Section>
  );
}
