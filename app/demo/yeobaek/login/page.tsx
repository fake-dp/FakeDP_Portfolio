"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useShop } from "../_components/cart-provider";

const BASE = "/demo/yeobaek";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useShop();
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email.trim() || "guest@yeobaek.com");
    router.push(`${BASE}/mypage`);
  };

  const social = (label: string) => {
    login(`${label}@yeobaek.com`);
    router.push(`${BASE}/mypage`);
  };

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-6 py-16">
      <div className="text-center">
        <p className="font-[family-name:var(--font-yeobaek-serif)] text-3xl tracking-[0.35em] text-[#232019]">
          여백
        </p>
        <p className="mt-3 text-sm text-[#7A7263]">로그인하고 여백을 더 편하게</p>
      </div>

      <form onSubmit={submit} className="mt-10 space-y-3">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="이메일"
          className="w-full rounded-md border border-[#E4DDD0] bg-[#FCFAF5] px-4 py-3.5 text-sm text-[#232019] outline-none placeholder:text-[#B4AC9D] focus:border-[#A6603D]"
        />
        <input
          type="password"
          required
          value={pw}
          onChange={(e) => setPw(e.target.value)}
          placeholder="비밀번호"
          className="w-full rounded-md border border-[#E4DDD0] bg-[#FCFAF5] px-4 py-3.5 text-sm text-[#232019] outline-none placeholder:text-[#B4AC9D] focus:border-[#A6603D]"
        />
        <button
          type="submit"
          className="w-full rounded-md bg-[#232019] py-3.5 text-sm tracking-[0.05em] text-[#F6F3ED] transition-colors hover:bg-[#3A342A]"
        >
          로그인
        </button>
      </form>

      <div className="my-6 flex items-center gap-3 text-xs text-[#B4AC9D]">
        <span className="h-px flex-1 bg-[#E4DDD0]" />
        간편 로그인
        <span className="h-px flex-1 bg-[#E4DDD0]" />
      </div>

      <div className="space-y-2.5">
        <button
          onClick={() => social("kakao")}
          className="w-full rounded-md bg-[#FEE500] py-3.5 text-sm font-medium text-[#191600] transition-opacity hover:opacity-90"
        >
          카카오로 시작하기
        </button>
        <button
          onClick={() => social("naver")}
          className="w-full rounded-md bg-[#03C75A] py-3.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
        >
          네이버로 시작하기
        </button>
      </div>

      <p className="mt-8 text-center text-sm text-[#7A7263]">
        아직 회원이 아니신가요?{" "}
        <Link href={`${BASE}/login`} className="text-[#A6603D] underline underline-offset-2">
          회원가입
        </Link>
      </p>
      <p className="mt-4 text-center text-[11px] text-[#B4AC9D]">
        데모 화면입니다 · 아무 정보나 입력해도 로그인됩니다
      </p>
    </main>
  );
}
