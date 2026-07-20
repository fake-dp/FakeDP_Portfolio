"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

const BASE = "/demo/classon";
const SUGGEST = ["웹개발", "피그마", "데이터 분석", "영상편집"];

export function HeroSearch() {
  const router = useRouter();
  const [q, setQ] = useState("");

  const go = (kw?: string) => {
    const term = (kw ?? q).trim();
    router.push(`${BASE}/courses${term ? `?q=${encodeURIComponent(term)}` : ""}`);
  };

  return (
    <div className="mx-auto mt-8 max-w-lg">
      <form
        onSubmit={(e) => { e.preventDefault(); go(); }}
        className="flex items-center gap-2 rounded-full bg-white p-2 pl-5 shadow-lg"
      >
        <Search className="size-5 shrink-0 text-[#9A9AA8]" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="배우고 싶은 걸 검색해보세요"
          className="w-full bg-transparent text-[#16161D] outline-none placeholder:text-[#B0B0BD]"
        />
        <button type="submit" className="shrink-0 rounded-full bg-[#5B54E8] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#6e67f0]">
          검색
        </button>
      </form>
      <div className="mt-3 flex flex-wrap justify-center gap-2">
        {SUGGEST.map((s) => (
          <button
            key={s}
            onClick={() => go(s)}
            className="rounded-full bg-white/15 px-3 py-1 text-xs text-white/85 backdrop-blur transition-colors hover:bg-white/25"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
