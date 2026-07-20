"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Star, Users, PlayCircle, ChevronDown, Check, Clock, BookOpen } from "lucide-react";
import { useEnroll } from "./enroll-provider";
import { CAT_LABEL, courseMeta, won, type Course } from "./data";

const BASE = "/demo/classon";

const SAMPLE_REVIEWS = [
  { name: "수강생 김**", rating: 5, body: "설명이 진짜 쉽고 실습 위주라 끝까지 완주했어요. 강추!" },
  { name: "수강생 이**", rating: 5, body: "혼자 막히던 부분을 딱딱 짚어줘서 속이 시원했습니다." },
  { name: "수강생 박**", rating: 4, body: "입문용으로 최고. 다음 심화 강의도 나오면 좋겠어요." },
];

export function CourseView({ course }: { course: Course }) {
  const { enroll, isEnrolled } = useEnroll();
  const [open, setOpen] = useState(0);
  const enrolled = isEnrolled(course.id);
  const meta = courseMeta(course);

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
      {/* main */}
      <div>
        <div className="flex items-center gap-2 text-xs">
          <span className="rounded bg-[#ECEBFC] px-2 py-0.5 font-medium text-[#5B54E8]">{CAT_LABEL[course.category]}</span>
          <span className="text-[#9A9AA8]">{course.level}</span>
        </div>
        <h1 className="mt-3 text-3xl font-bold leading-snug text-[#16161D] md:text-4xl">{course.title}</h1>
        <p className="mt-3 max-w-2xl leading-relaxed text-[#5A5A68]">{course.summary}</p>
        <div className="mt-4 flex items-center gap-4 text-sm text-[#6B6B7B]">
          <span className="flex items-center gap-1 font-medium text-[#16161D]">
            <Star className="size-4 fill-[#FFB020] text-[#FFB020]" /> {course.rating}
          </span>
          <span className="flex items-center gap-1"><Users className="size-4" /> {course.students.toLocaleString()}명</span>
          <span>{course.instructor} 강사</span>
        </div>

        {/* 배우는 것 */}
        <div className="mt-10 rounded-2xl bg-[#F0F0F7] p-6">
          <h2 className="font-semibold text-[#16161D]">이 강의로 배우는 것</h2>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {course.points.map((p) => (
              <li key={p} className="flex items-start gap-2 text-sm text-[#3A3A47]">
                <Check className="mt-0.5 size-4 shrink-0 text-[#5B54E8]" /> {p}
              </li>
            ))}
          </ul>
        </div>

        {/* 커리큘럼 아코디언 */}
        <div className="mt-10">
          <h2 className="mb-4 text-xl font-bold text-[#16161D]">커리큘럼</h2>
          <p className="mb-4 text-sm text-[#8A8A99]">총 {course.chapters.length}개 챕터 · {meta.lessons}개 강의 · 약 {meta.hours}시간</p>
          <div className="divide-y divide-[#ECECF3] overflow-hidden rounded-2xl ring-1 ring-[#ECECF3]">
            {course.chapters.map((ch, i) => {
              const isOpen = open === i;
              return (
                <div key={ch.title} className="bg-white">
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between px-5 py-4 text-left"
                  >
                    <span className="font-medium text-[#16161D]">{ch.title}</span>
                    <ChevronDown className={`size-5 shrink-0 text-[#9A9AA8] transition-transform ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.ul
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        {ch.lessons.map((l) => (
                          <li key={l.title} className="flex items-center justify-between border-t border-[#F2F2F7] px-5 py-3 text-sm">
                            <span className="flex items-center gap-2 text-[#4A4A57]">
                              <PlayCircle className="size-4 text-[#B7B4E8]" />
                              {l.title}
                              {l.preview && <span className="rounded bg-[#ECEBFC] px-1.5 py-0.5 text-[10px] font-medium text-[#5B54E8]">미리보기</span>}
                            </span>
                            <span className="text-[#9A9AA8]">{l.min}분</span>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* 수강평 */}
        <div className="mt-10">
          <h2 className="mb-4 text-xl font-bold text-[#16161D]">수강평</h2>
          <ul className="space-y-3">
            {SAMPLE_REVIEWS.map((r) => (
              <li key={r.name} className="rounded-2xl bg-white p-5 ring-1 ring-[#ECECF3]">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`size-3.5 ${i < r.rating ? "fill-[#FFB020] text-[#FFB020]" : "fill-[#E7E7EF] text-[#E7E7EF]"}`} />
                  ))}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#3A3A47]">{r.body}</p>
                <p className="mt-2 text-xs text-[#9A9AA8]">{r.name}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* sticky enroll */}
      <aside className="lg:sticky lg:top-24 lg:h-fit">
        <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-[#ECECF3]">
          <div className="relative aspect-[16/10] w-full bg-[#ECEBFC]">
            <Image src={course.thumb} alt={course.title} fill sizes="360px" className="object-cover" />
            <div className="absolute inset-0 grid place-items-center bg-black/15">
              <PlayCircle className="size-12 text-white/90" />
            </div>
          </div>
          <div className="p-6">
            <p className="text-2xl font-bold text-[#16161D]">{won(course.price)}</p>
            <p className="mt-1 text-xs text-[#9A9AA8]">평생 소장 · 무제한 재시청</p>

            {enrolled ? (
              <Link
                href={`${BASE}/my`}
                className="mt-5 block rounded-xl bg-[#16161D] py-3.5 text-center text-sm font-medium text-white transition-colors hover:bg-[#2A2A34]"
              >
                내 강의실에서 이어보기
              </Link>
            ) : (
              <button
                onClick={() => enroll(course.id)}
                className="mt-5 w-full rounded-xl bg-[#5B54E8] py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#6e67f0]"
              >
                수강신청
              </button>
            )}

            <dl className="mt-6 space-y-2.5 border-t border-[#ECECF3] pt-5 text-sm">
              <Meta icon={<BookOpen className="size-4" />} k="강의 수" v={`${meta.lessons}개`} />
              <Meta icon={<Clock className="size-4" />} k="총 길이" v={`약 ${meta.hours}시간`} />
              <Meta icon={<Users className="size-4" />} k="수강생" v={`${course.students.toLocaleString()}명`} />
            </dl>
          </div>
        </div>
      </aside>
    </div>
  );
}

function Meta({ icon, k, v }: { icon: React.ReactNode; k: string; v: string }) {
  return (
    <div className="flex items-center justify-between text-[#6B6B7B]">
      <dt className="flex items-center gap-1.5">{icon}{k}</dt>
      <dd className="font-medium text-[#16161D]">{v}</dd>
    </div>
  );
}
