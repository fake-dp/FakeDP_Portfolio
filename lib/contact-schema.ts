import { z } from "zod";

// 05-11-1 문의 폼 스키마(zod 3). client/server 공유 단일 파일(우회 방지).
export const contactSchema = z.object({
  name: z.string().min(1, "이름을 입력해 주세요."),
  contact: z
    .string()
    .min(1, "연락 수단을 입력해 주세요.")
    .refine(
      (v) => !v.includes("@") || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
      "이메일 형식이 올바르지 않아요.",
    ),
  type: z.enum(["landing", "business", "custom", "etc"]).optional(), // S-4
  message: z.string().min(10, "문의 내용을 조금만 더 적어 주세요."),
  budget: z.string().optional(),
  agree: z.literal(true, {
    errorMap: () => ({ message: "개인정보 수집에 동의해 주세요." }),
  }),
  // honeypot: 비어야 정상(채워지면 봇). 사용자에겐 숨김.
  // ※ max(0) 미적용: 채워져도 스키마는 통과시키고, route에서 조용히 성공 처리(봇 기만).
  //   (05-11-1의 max(0)은 05-11-3의 "채워지면 ok 반환" 로직과 모순 → 후자를 채택)
  company_website: z.string().optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
