"use client";

import Image from "next/image";
import Link from "next/link";
import { GraduationCap, PlayCircle } from "lucide-react";
import { useEnroll } from "../_components/enroll-provider";
import { COURSES, courseMeta } from "../_components/data";

const BASE = "/demo/classon";

// 데모용 진도(강의별 고정 값)
function mockProgress(id: string) {
  const n = id.split("").reduce((s, c) => s + c.charCodeAt(0), 0);
  return 15 + (n % 6) * 14; // 15~85%
}

export default function MyPage() {
  const { enrolled, ready } = useEnroll();
  const list = COURSES.filter((c) => enrolled.includes(c.id));

  return (
    <main className="mx-auto max-w-6xl px-5 py-12 md:px-6 md:py-16">
      <h1 className="text-3xl font-bold text-[#16161D] md:text-4xl">내 강의실</h1>
      <p className="mt-2 text-[#8A8A99]">수강 중인 강의를 이어서 학습하세요.</p>

      {ready && list.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-[#DADAE6] bg-white py-20 text-center">
          <GraduationCap className="mx-auto size-10 text-[#C4C4D2]" strokeWidth={1.3} />
          <p className="mt-4 text-[#6B6B7B]">아직 수강 중인 강의가 없어요.</p>
          <Link href={BASE} className="mt-5 inline-block rounded-full bg-[#5B54E8] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#6e67f0]">
            강의 둘러보기
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {list.map((c) => {
            const p = mockProgress(c.id);
            const meta = courseMeta(c);
            return (
              <div key={c.id} className="flex gap-4 rounded-2xl bg-white p-4 ring-1 ring-[#ECECF3]">
                <div className="relative size-28 shrink-0 overflow-hidden rounded-xl bg-[#ECEBFC]">
                  <Image src={c.thumb} alt={c.title} fill sizes="112px" className="object-cover" />
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <p className="text-xs text-[#9A9AA8]">{c.instructor} 강사</p>
                  <h3 className="mt-0.5 line-clamp-2 font-semibold leading-snug text-[#16161D]">{c.title}</h3>
                  <div className="mt-auto">
                    <div className="flex items-center justify-between text-xs text-[#6B6B7B]">
                      <span>진도 {p}%</span>
                      <span>{meta.lessons}개 강의</span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#EDEDF4]">
                      <div className="h-full rounded-full bg-[#5B54E8]" style={{ width: `${p}%` }} />
                    </div>
                    <Link
                      href={`${BASE}/courses/${c.id}`}
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-[#5B54E8]"
                    >
                      <PlayCircle className="size-4" /> 이어서 학습
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
