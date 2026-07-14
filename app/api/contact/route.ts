import { contactSchema } from "@/lib/contact-schema";
import { sendContact } from "@/lib/send-contact";

// 05-11-3 문의 전송 Route Handler. Resend SDK는 node runtime.
export const runtime = "nodejs";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  // 서버 재검증(클라 우회 방지, 동일 zod 스키마).
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  // honeypot 채워지면 봇 → 조용히 성공 처리(메일 미발송).
  if (parsed.data.company_website) {
    return Response.json({ ok: true });
  }

  try {
    await sendContact(parsed.data);
    return Response.json({ ok: true });
  } catch (err) {
    console.error("[contact] send failed:", err);
    return Response.json({ ok: false, error: "send_failed" }, { status: 500 });
  }
}
