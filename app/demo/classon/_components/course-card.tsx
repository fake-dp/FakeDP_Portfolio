"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, Users } from "lucide-react";
import { CAT_LABEL, won, type Course } from "./data";

const BASE = "/demo/classon";

export function CourseCard({ c }: { c: Course }) {
  return (
    <motion.article
      layout
      initial={false}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.25 }}
    >
      <Link href={`${BASE}/courses/${c.id}`} className="group block overflow-hidden rounded-2xl bg-white ring-1 ring-[#ECECF3] transition-shadow hover:shadow-[0_18px_40px_-24px_rgba(91,84,232,0.4)]">
        <div className="relative aspect-[16/10] w-full bg-[#ECEBFC]">
          <Image src={c.thumb} alt={c.title} fill sizes="(max-width:1024px) 50vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
          {c.badge && (
            <span className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-bold ${c.badge === "NEW" ? "bg-[#5B54E8] text-white" : "bg-[#16161D] text-white"}`}>
              {c.badge}
            </span>
          )}
        </div>
        <div className="p-5">
          <div className="flex items-center gap-2 text-xs">
            <span className="rounded bg-[#ECEBFC] px-2 py-0.5 font-medium text-[#5B54E8]">{CAT_LABEL[c.category]}</span>
            <span className="text-[#9A9AA8]">{c.level}</span>
          </div>
          <h3 className="mt-2.5 line-clamp-2 font-semibold leading-snug text-[#16161D]">{c.title}</h3>
          <p className="mt-1 text-sm text-[#8A8A99]">{c.instructor} 강사</p>
          <div className="mt-3 flex items-center gap-3 text-xs text-[#6B6B7B]">
            <span className="flex items-center gap-1 font-medium text-[#16161D]">
              <Star className="size-3.5 fill-[#FFB020] text-[#FFB020]" /> {c.rating}
            </span>
            <span className="flex items-center gap-1">
              <Users className="size-3.5" /> {c.students.toLocaleString()}
            </span>
          </div>
          <p className="mt-3 text-lg font-bold text-[#16161D]">{won(c.price)}</p>
        </div>
      </Link>
    </motion.article>
  );
}
