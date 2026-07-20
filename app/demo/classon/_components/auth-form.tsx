"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { GraduationCap } from "lucide-react";
import { useEnroll } from "./enroll-provider";

const BASE = "/demo/classon";

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const { login } = useEnroll();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const isSignup = mode === "signup";

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email.trim() || "guest@classon.com", isSignup ? name.trim() : undefined);
    router.push(`${BASE}/my`);
  };
  const social = (provider: string) => {
    login(`${provider}@classon.com`, provider);
    router.push(`${BASE}/my`);
  };

  return (
    <main className="mx-auto flex min-h-[78vh] max-w-md flex-col justify-center px-6 py-14">
      <div className="text-center">
        <Link href={BASE} className="inline-flex items-center gap-1.5 font-[family-name:var(--font-classon-display)] text-2xl font-bold text-[#16161D]">
          <GraduationCap className="size-7 text-[#5B54E8]" />
          ClassOn
        </Link>
        <h1 className="mt-6 text-2xl font-bold text-[#16161D]">
          {isSignup ? "회원가입" : "다시 오셨네요"}
        </h1>
        <p className="mt-2 text-sm text-[#8A8A99]">
          {isSignup ? "몇 초면 끝나요. 배움을 시작해볼까요?" : "학습을 이어서 시작하세요."}
        </p>
      </div>

      <form onSubmit={submit} className="mt-8 space-y-3">
        {isSignup && (
          <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="이름" className={inputCls} />
        )}
        <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="이메일" className={inputCls} />
        <input required type="password" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="비밀번호" className={inputCls} />
        <button type="submit" className="w-full rounded-xl bg-[#5B54E8] py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#6e67f0]">
          {isSignup ? "가입하고 시작하기" : "로그인"}
        </button>
      </form>

      <div className="my-6 flex items-center gap-3 text-xs text-[#B0B0BD]">
        <span className="h-px flex-1 bg-[#ECECF3]" /> 간편 {isSignup ? "가입" : "로그인"} <span className="h-px flex-1 bg-[#ECECF3]" />
      </div>
      <div className="space-y-2.5">
        <button onClick={() => social("kakao")} className="w-full rounded-xl bg-[#FEE500] py-3.5 text-sm font-medium text-[#191600] transition-opacity hover:opacity-90">카카오로 계속하기</button>
        <button onClick={() => social("google")} className="w-full rounded-xl border border-[#E4E4EE] bg-white py-3.5 text-sm font-medium text-[#3A3A47] transition-colors hover:bg-[#FAFAFD]">Google로 계속하기</button>
      </div>

      <p className="mt-8 text-center text-sm text-[#8A8A99]">
        {isSignup ? "이미 계정이 있으세요? " : "아직 회원이 아니세요? "}
        <Link href={`${BASE}/${isSignup ? "login" : "signup"}`} className="font-medium text-[#5B54E8] underline underline-offset-2">
          {isSignup ? "로그인" : "회원가입"}
        </Link>
      </p>
      <p className="mt-3 text-center text-[11px] text-[#C0C0CC]">데모 화면입니다 · 아무 값이나 입력해도 됩니다</p>
    </main>
  );
}

const inputCls =
  "w-full rounded-xl border border-[#E4E4EE] bg-white px-4 py-3.5 text-sm text-[#16161D] outline-none placeholder:text-[#B0B0BD] focus:border-[#5B54E8]";
