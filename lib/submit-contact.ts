import { CONTACT_TYPE_LABELS } from "@/lib/contact-types";
import type { ContactInput } from "@/lib/contact-schema";

// 문의 전송(클라이언트). Web3Forms 무료 플랜은 Cloudflare 뒤에 있어 브라우저에서만
// 전송 가능 → 서버 라우트가 아닌 클라에서 직접 호출한다. access_key는 공개용 설계값.
//
// 우선순위:
//   1) NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY 있으면 → Web3Forms 직접 전송(운영)
//   2) 없으면 → /api/contact 폴백(개발 로그 / Resend 대안)
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

/**
 * Web3Forms 전송용 FormData 구성.
 * ⚠️ JSON(+Content-Type: application/json)은 CORS preflight(OPTIONS)를 유발해
 *    Cloudflare에서 막힐 수 있음. FormData는 "simple request"라 preflight가 없음
 *    (게임 사이트 Weird-Arcade에서 검증된 방식). Content-Type 헤더는 절대 수동 지정 X
 *    → 브라우저가 boundary 포함해 자동 설정.
 * 선택한 문의 유형/예산이 라벨로 정확히 매핑되는지 여기서 결정.
 */
export function buildWeb3FormsFormData(data: ContactInput, accessKey: string) {
  const typeLabel = data.type ? CONTACT_TYPE_LABELS[data.type] : "미지정";
  const budgetLabel = data.budget || "미기재";

  const fd = new FormData();
  fd.append("access_key", accessKey);
  fd.append("subject", `[JH Foliopus 문의] ${data.name} · ${typeLabel}`);
  fd.append("from_name", "JH Foliopus 문의폼");
  // 메일 본문에 노출되는 필드(한글 라벨 그대로 표시됨)
  fd.append("이름/회사", data.name);
  fd.append("연락 수단", data.contact);
  fd.append("문의 유형", typeLabel);
  fd.append("예산 범위", budgetLabel);
  fd.append("문의 내용", data.message);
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
