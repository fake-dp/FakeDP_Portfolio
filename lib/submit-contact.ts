import { CONTACT_TYPE_LABELS } from "@/lib/contact-types";
import type { ContactInput } from "@/lib/contact-schema";

// 문의 전송(클라이언트). Web3Forms 무료 플랜은 Cloudflare 뒤에 있어 브라우저에서만
// 전송 가능 → 서버 라우트가 아닌 클라에서 직접 호출한다. access_key는 공개용 설계값.
//
// 우선순위:
//   1) NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY 있으면 → Web3Forms 직접 전송(운영)
//   2) 없으면 → /api/contact 폴백(개발 로그 / Resend 대안)
// 공개용 access key라 하드코딩(배포본 env 미등록이어도 폼 전송 동작). env 있으면 우선.
const WEB3FORMS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "91c727ca-7ad6-477a-9d97-b10b8665f9a3";

/**
 * Web3Forms 전송용 FormData 구성.
 * ⚠️ 두 가지 함정 회피:
 *   1) JSON(+Content-Type: application/json)은 CORS preflight를 유발해 Cloudflare에서
 *      막힐 수 있음 → FormData("simple request", preflight 없음)로 전송.
 *      Content-Type 헤더는 수동 지정 X(브라우저가 boundary 포함 자동 설정).
 *   2) FormData의 "필드 이름(key)"에 한글을 쓰면 Web3Forms 메일에서 라벨이 깨짐(mojibake).
 *      → 필드 key는 ASCII만, 한글은 전부 "값"에 담는다(값 인코딩은 정상).
 *      상세 항목은 message 하나에 정리해 메일 본문을 완전히 제어한다.
 * 선택한 문의 유형/예산이 라벨로 정확히 매핑되는지 여기서 결정.
 */
export function buildWeb3FormsFormData(data: ContactInput, accessKey: string) {
  const typeLabel = data.type ? CONTACT_TYPE_LABELS[data.type] : "미지정";
  const budgetLabel = data.budget || "미기재";

  const body = [
    `▪ 이름/회사: ${data.name}`,
    `▪ 연락 수단: ${data.contact}`,
    `▪ 문의 유형: ${typeLabel}`,
    `▪ 예산 범위: ${budgetLabel}`,
    "",
    "▪ 문의 내용:",
    data.message,
  ].join("\n");

  const fd = new FormData();
  fd.append("access_key", accessKey);
  fd.append("subject", `[JH Foliopus 문의] ${data.name} · ${typeLabel}`);
  fd.append("from_name", "JH Foliopus 문의폼");
  // ASCII 필드명만 사용(라벨 깨짐 방지). 한글은 모두 값에 담김.
  fd.append("name", data.name);
  fd.append("message", body);
  // 연락 수단이 이메일이면 회신(reply-to)로 지정 → 받은 메일에서 바로 답장 가능
  if (data.contact.includes("@")) fd.append("email", data.contact);
  return fd;
}

export async function submitContact(data: ContactInput, signal?: AbortSignal) {
  // honeypot 채워지면 봇 → 조용히 성공 처리(미발송)
  if (data.company_website) return;

  if (WEB3FORMS_KEY) {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: buildWeb3FormsFormData(data, WEB3FORMS_KEY),
      signal,
    });
    const result = (await res.json().catch(() => null)) as
      | { success?: boolean; message?: string }
      | null;
    if (!res.ok || !result?.success) {
      throw new Error(`web3forms failed: ${res.status} ${result?.message ?? "unknown"}`);
    }
    return;
  }

  // 폴백: 서버 라우트(개발 로그 / Resend)
  const res = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    signal,
  });
  if (!res.ok) throw new Error("send_failed");
}
