import { CONTACT_TYPE_LABELS } from "@/lib/contact-types";
import type { ContactInput } from "@/lib/contact-schema";

// 서버측 문의 전송(05-11-3). Resend 권장안(S-8).
//
// ⚠️ 현재 API 키 미설정 상태:
//   RESEND_API_KEY / CONTACT_TO_EMAIL / CONTACT_FROM_EMAIL 중 하나라도 없으면
//   실제 전송을 건너뛰고 서버 콘솔에만 남긴 뒤 정상 반환한다(UI 흐름 유지).
//   → 배포 시 .env에 위 3개 값을 채우면 아래 실제 전송 블록이 자동 활성화된다.
export async function sendContact(data: ContactInput) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  const typeLabel = data.type ? CONTACT_TYPE_LABELS[data.type] : "미지정";

  if (!apiKey || !to || !from) {
    // --- 개발 단계(키 없음): 실제 전송 스킵, 접수 내용만 로그 ---
    console.info("[contact] (dev) 전송 스킵 — env 미설정. 접수 내용:", {
      name: data.name,
      contact: data.contact,
      type: typeLabel,
      budget: data.budget || "미기재",
      message: data.message,
    });
    return;
  }

  // --- 실제 전송(키 설정 시 자동 활성화) ---
  // resend 패키지는 이미 설치돼 있음. 키가 있을 때만 동적 import + 인스턴스화.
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
      `예산 범위: ${data.budget || "미기재"}`,
      "",
      "문의 내용:",
      data.message,
    ].join("\n"),
  });
}
