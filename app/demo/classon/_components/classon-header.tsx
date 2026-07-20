"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { GraduationCap, Search } from "lucide-react";
import { useEnroll } from "./enroll-provider";

const BASE = "/demo/classon";

export function ClassonHeader() {
  const router = useRouter();
  const { enrolled, user, logout } = useEnroll();
  const [scrolled, setScrolled] = useState(false);
  const [q, setQ] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`${BASE}/courses${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ""}`);
  };

  return (
    <header className={`sticky top-0 z-40 border-b border-[#ECECF3] transition-colors ${scrolled ? "bg-white/90 backdrop-blur" : "bg-white"}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:px-6">
        <Link href={BASE} className="flex shrink-0 items-center gap-1.5 font-[family-name:var(--font-classon-display)] text-xl font-bold text-[#16161D]">
          <GraduationCap className="size-6 text-[#5B54E8]" />
          ClassOn
        </Link>

        <form onSubmit={submitSearch} className="hidden flex-1 items-center gap-2 rounded-full bg-[#F0F0F7] px-4 py-2 text-sm md:flex md:max-w-sm">
          <Search className="size-4 shrink-0 text-[#8A8A99]" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="무엇을 배우고 싶으세요?"
            className="w-full bg-transparent text-[#16161D] outline-none placeholder:text-[#9A9AA8]"
          />
        </form>

        <nav className="flex shrink-0 items-center gap-4 text-sm">
          <Link href={`${BASE}/courses`} className="hidden text-[#4A4A57] transition-colors hover:text-[#5B54E8] sm:block">강의</Link>
          <Link href={`${BASE}/my`} className="relative text-[#4A4A57] transition-colors hover:text-[#5B54E8]">
            내 강의실
            {enrolled.length > 0 && (
              <span className="absolute -right-4 -top-2 grid h-4 min-w-[16px] place-items-center rounded-full bg-[#5B54E8] px-1 text-[10px] font-medium text-white">{enrolled.length}</span>
            )}
          </Link>
          {user ? (
            <div className="flex items-center gap-2">
              <span className="hidden text-[#16161D] sm:inline">{user.name}님</span>
              <button onClick={logout} className="text-[#9A9AA8] transition-colors hover:text-[#5B54E8]">로그아웃</button>
            </div>
          ) : (
            <Link href={`${BASE}/login`} className="rounded-full bg-[#5B54E8] px-4 py-2 font-medium text-white transition-colors hover:bg-[#6e67f0]">
              로그인
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
