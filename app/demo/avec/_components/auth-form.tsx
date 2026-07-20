"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "./cart-provider";

const BASE = "/demo/avec";

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const { login } = useCart();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const isSignup = mode === "signup";

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email.trim() || "guest@avec.com", isSignup ? name.trim() : undefined);
    router.push(`${BASE}/mypage`);
  };
  const social = (p: string) => { login(`${p}@avec.com`, p); router.push(`${BASE}/mypage`); };

  return (
    <main className="mx-auto flex min-h-[78vh] max-w-sm flex-col justify-center px-6 py-14">
      <div className="text-center">
        <Link href={BASE} className="font-[family-name:var(--font-avec-display)] text-2xl tracking-[0.3em] text-[#1A1A17]">AVEC</Link>
        <h1 className="mt-6 text-lg tracking-[0.1em] text-[#1A1A17]">{isSignup ? "CREATE ACCOUNT" : "SIGN IN"}</h1>
      </div>

      <form onSubmit={submit} className="mt-8 space-y-2.5">
        {isSignup && <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="이름" className={inputCls} />}
        <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="이메일" className={inputCls} />
        <input required type="password" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="비밀번호" className={inputCls} />
        <button type="submit" className="w-full bg-[#1A1A17] py-3.5 text-xs font-medium tracking-[0.15em] text-white transition-colors hover:bg-[#333]">
          {isSignup ? "JOIN AVEC" : "SIGN IN"}
        </button>
      </form>

      <div className="my-6 flex items-center gap-3 text-[11px] tracking-[0.1em] text-[#B7B1A2]">
        <span className="h-px flex-1 bg-[#E7E3DB]" /> OR <span className="h-px flex-1 bg-[#E7E3DB]" />
      </div>
      <div className="space-y-2.5">
        <button onClick={() => social("kakao")} className="w-full bg-[#FEE500] py-3.5 text-xs font-medium tracking-[0.05em] text-[#191600] transition-opacity hover:opacity-90">카카오로 계속하기</button>
        <button onClick={() => social("naver")} className="w-full bg-[#03C75A] py-3.5 text-xs font-medium tracking-[0.05em] text-white transition-opacity hover:opacity-90">네이버로 계속하기</button>
      </div>

      <p className="mt-8 text-center text-xs text-[#8A857C]">
        {isSignup ? "이미 계정이 있으세요? " : "아직 회원이 아니세요? "}
        <Link href={`${BASE}/${isSignup ? "login" : "signup"}`} className="text-[#1A1A17] underline underline-offset-2">{isSignup ? "로그인" : "회원가입"}</Link>
      </p>
      <p className="mt-3 text-center text-[11px] text-[#B7B1A2]">데모 화면 · 아무 값이나 입력해도 됩니다</p>
    </main>
  );
}

const inputCls = "w-full border border-[#E0DBD0] bg-white px-4 py-3.5 text-sm text-[#1A1A17] outline-none placeholder:text-[#B7B1A2] focus:border-[#1A1A17]";
