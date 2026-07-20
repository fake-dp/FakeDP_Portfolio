import { CONTACT_TYPE_LABELS } from "@/lib/contact-types";
import type { ContactInput } from "@/lib/contact-schema";

// 서버측 문의 전송 폴백(05-11-3).
//
// ※ 운영 전송은 클라이언트에서 Web3Forms로 직접 처리한다(lib/submit-contact.ts).
//    Web3Forms 무료 플랜은 Cloudflare 뒤에 있어 서버(curl 포함) 호출이 차단되기 때문.
//    이 라우트는 NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY가 없을 때만 타는 폴백:
//      - Resend env(RESEND_API_KEY/CONTACT_TO_EMAIL/CONTACT_FROM_EMAIL) 있으면 Resend 전송
//      - 없으면 개발 로그만 남기고 정상 반환(UI 흐름 유지)
export async function sendContact(data: ContactInput) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  const typeLabel = data.type ? CONTACT_TYPE_LABELS[data.type] : "미지정";
  const budgetLabel = data.budget || "미기재";

  if (!apiKey || !to || !from) {
    // --- 키 없음(개발): 실제 전송 스킵, 접수 내용만 로그 ---
    console.info("[contact] (dev) 전송 스킵 — Resend env 미설정. 접수 내용:", {
      name: data.name,
      contact: data.contact,
      type: typeLabel,
      budget: budgetLabel,
      message: data.message,
    });
    return;
  }

  // --- Resend 전송(대안) ---
  const { Resend } = await import("resend");
  const resend = new Resend(apiKey);

  await resend.emails.send({
    from,
    to,
    replyTo: data.contact.includes("@") ? data.contact : undefined,
    subject: `[JH Foliopus 문의] ${data.name} · ${typeLabel}`,
    text: [
      `이름/회사: ${data.name}`,
      `연락 수단: ${data.contact}`,
      `문의 유형: ${typeLabel}`,
      `예산 범위: ${budgetLabel}`,
      "",
      "문의 내용:",
      data.message,
    ].join("\n"),
  });
}
