"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle } from "lucide-react";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";
import { CONTACT_TYPE_OPTIONS, type ContactType } from "@/lib/contact-types";
import { CONTACT_TIMEOUT_MS } from "@/lib/constants";
import { CHANNELS } from "@/content/site";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { CopyButton } from "@/components/common/copy-button";
import { ContactSuccess } from "./contact-success";
import { cn } from "@/lib/utils";

type FormStatus = "idle" | "loading" | "success" | "error";

const BUDGET_OPTIONS = ["500만원 미만", "500~1,000만원", "1,000만원 이상", "미정"];

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p role="alert" className="text-body-sm text-error-fg">
      {message}
    </p>
  );
}

// 05-11-2 문의 폼. RHF+zod, onBlur, 상태머신(idle/loading/success/error), honeypot.
export function ContactForm({ defaultType }: { defaultType?: ContactType }) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    mode: "onBlur",
    defaultValues: { type: defaultType },
  });

  const onValid = async (values: ContactInput) => {
    setStatus("loading");
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), CONTACT_TIMEOUT_MS);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
        signal: controller.signal,
      });
      clearTimeout(timeout);
      if (!res.ok) throw new Error("send_failed");
      setStatus("success");
    } catch {
      clearTimeout(timeout);
      setStatus("error");
    }
  };

  if (status === "success") return <ContactSuccess />;

  const loading = status === "loading";

  return (
    <form onSubmit={handleSubmit(onValid)} noValidate className="flex flex-col gap-5">
      {/* 전송 실패 알림(03-9 error(전송)): 입력값 보존 + 재시도 + 대체 채널(단일 실패점 회피). */}
      {status === "error" && (
        <div
          role="alert"
          className="flex flex-col gap-3 rounded-card border-l-2 border-error bg-error-subtle p-4"
        >
          <div className="flex items-center gap-2 text-error-fg">
            <AlertCircle className="size-4" strokeWidth={2} />
            <span className="text-body-sm font-medium">
              전송에 실패했어요. 잠시 후 다시 시도하시거나 오픈카톡·이메일로 연락 주세요.
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button type="submit" size="sm">
              다시 보내기
            </Button>
            {CHANNELS.openKakao && (
              <Button asChild size="sm" variant="outline">
                <a href={CHANNELS.openKakao} target="_blank" rel="noopener noreferrer">
                  오픈카톡으로 문의
                </a>
              </Button>
            )}
            {CHANNELS.email && <CopyButton value={CHANNELS.email} label="이메일 복사" />}
          </div>
        </div>
      )}

      {/* 이름/회사 */}
      <div className="flex flex-col gap-2">
        <Label htmlFor="name">
          이름 / 회사 <span className="text-error">*</span>
        </Label>
        <Input
          id="name"
          {...register("name")}
          aria-invalid={!!errors.name}
          className={cn(errors.name && "border-error")}
          placeholder="홍길동 또는 회사명"
        />
        <FieldError message={errors.name?.message} />
      </div>

      {/* 연락 수단 */}
      <div className="flex flex-col gap-2">
        <Label htmlFor="contact">
          연락 수단 <span className="text-error">*</span>
        </Label>
        <Input
          id="contact"
          {...register("contact")}
          aria-invalid={!!errors.contact}
          className={cn(errors.contact && "border-error")}
          placeholder="이메일 또는 연락받을 채널"
        />
        <FieldError message={errors.contact?.message} />
      </div>

      {/* 문의 유형(선택, S-4) */}
      <div className="flex flex-col gap-2">
        <Label htmlFor="type">문의 유형</Label>
        <select
          id="type"
          {...register("type", {
            setValueAs: (v) => (v === "" ? undefined : v),
          })}
          className="h-11 w-full rounded-lg border border-border bg-background px-3 text-body text-neutral-900 focus-visible:border-neutral-900 focus-visible:outline-none"
        >
          <option value="">선택 안 함</option>
          {CONTACT_TYPE_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      {/* 프로젝트 내용 */}
      <div className="flex flex-col gap-2">
        <Label htmlFor="message">
          프로젝트 내용 <span className="text-error">*</span>
        </Label>
        <Textarea
          id="message"
          {...register("message")}
          aria-invalid={!!errors.message}
          className={cn("min-h-[140px]", errors.message && "border-error")}
          placeholder="어떤 사이트가 필요하신지 자유롭게 적어 주세요."
        />
        <FieldError message={errors.message?.message} />
      </div>

      {/* 예산 범위(선택) */}
      <div className="flex flex-col gap-2">
        <Label htmlFor="budget">예산 범위</Label>
        <select
          id="budget"
          {...register("budget")}
          className="h-11 w-full rounded-lg border border-border bg-background px-3 text-body text-neutral-900 focus-visible:border-neutral-900 focus-visible:outline-none"
        >
          <option value="">선택 안 함</option>
          {BUDGET_OPTIONS.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>

      {/* 개인정보 동의(필수) */}
      <div className="flex flex-col gap-2">
        <label htmlFor="agree" className="flex items-start gap-2 text-body-sm text-neutral-600">
          <input
            id="agree"
            type="checkbox"
            {...register("agree")}
            className="mt-0.5 size-5 shrink-0 accent-neutral-900"
          />
          <span>
            문의 처리를 위한 개인정보 수집·이용에 동의합니다. 입력하신 정보는 상담 목적으로만 사용됩니다.
            <span className="text-error"> *</span>
          </span>
        </label>
        <FieldError message={errors.agree?.message} />
      </div>

      {/* honeypot — 사용자에게 숨김(봇 차단) */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        {...register("company_website")}
        className="hidden"
      />

      <Button type="submit" size="lg" loading={loading} className="w-full sm:w-auto">
        {loading ? "보내는 중…" : "문의 보내기"}
      </Button>
    </form>
  );
}
