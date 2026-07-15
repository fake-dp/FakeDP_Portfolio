"use client";

import { useState } from "react";
import { Check, Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

const TIMES = ["10:00", "12:00", "14:00", "16:00", "18:00", "20:00"];
const PICKUP_MENU = [
  { name: "아메리카노", price: 4500 },
  { name: "카페 라떼", price: 5000 },
  { name: "콜드브루", price: 5000 },
  { name: "바스크 치즈케이크", price: 6500 },
  { name: "버터 스콘", price: 4000 },
  { name: "크로플", price: 5000 },
];

const won = (n: number) => n.toLocaleString("ko-KR") + "원";

const inputCls =
  "h-11 w-full rounded-xl border border-[#C9BBA5] bg-[#FBF8F2] px-3 text-[#2B2420] outline-none focus:border-[#8B5E3C]";

export function Reservation() {
  const [tab, setTab] = useState<"reserve" | "pickup">("reserve");
  const [done, setDone] = useState(false);

  // 예약
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [people, setPeople] = useState("2");
  // 픽업
  const [qty, setQty] = useState<Record<string, number>>({});
  // 공통
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const total = PICKUP_MENU.reduce((s, m) => s + (qty[m.name] ?? 0) * m.price, 0);
  const itemCount = Object.values(qty).reduce((a, b) => a + b, 0);
  const todayStr = new Date().toISOString().split("T")[0]; // 오늘(과거 날짜 선택 방지)

  const setItem = (n: string, d: number) =>
    setQty((q) => ({ ...q, [n]: Math.max(0, (q[n] ?? 0) + d) }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return setError("이름과 연락처를 입력해 주세요.");
    if (tab === "reserve" && (!date || !time)) return setError("날짜와 시간을 선택해 주세요.");
    if (tab === "pickup" && itemCount === 0) return setError("메뉴를 1개 이상 담아 주세요.");
    setError("");
    setDone(true);
  };

  const switchTab = (t: "reserve" | "pickup") => {
    setTab(t);
    setError("");
  };

  if (done) {
    return (
      <div className="flex flex-col items-start gap-4 rounded-3xl border border-[#C9BBA5] bg-[#FBF8F2] p-8">
        <span className="flex size-12 items-center justify-center rounded-full bg-[#8B5E3C] text-[#F7F3EC]">
          <Check className="size-6" />
        </span>
        <h3 className="font-serif text-2xl text-[#2B2420]">
          {tab === "reserve" ? "예약이 접수됐어요" : "주문이 접수됐어요"}
        </h3>
        <p className="text-[#5C5347]">
          {name}님,{" "}
          {tab === "reserve"
            ? `${date} ${time} · ${people}명 예약이 접수되었습니다.`
            : `총 ${itemCount}개 · ${won(total)} 픽업 주문이 접수되었습니다.`}{" "}
          확인 후 {phone}로 연락드릴게요.
        </p>
        <button
          onClick={() => {
            setDone(false);
            setQty({});
            setName("");
            setPhone("");
            setDate("");
            setTime("");
          }}
          className="rounded-full border border-[#8B5E3C] px-5 py-2 text-sm text-[#8B5E3C] transition-colors hover:bg-[#8B5E3C] hover:text-[#F7F3EC]"
        >
          다시 신청
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-[#C9BBA5] bg-[#FBF8F2] p-6 md:p-8">
      {/* 세그먼트 탭 */}
      <div className="mb-6 flex gap-1 rounded-full bg-[#EFE7D8] p-1">
        {(["reserve", "pickup"] as const).map((t) => (
          <button
            key={t}
            onClick={() => switchTab(t)}
            className={cn(
              "flex-1 rounded-full py-2 text-sm transition-colors",
              tab === t ? "bg-[#8B5E3C] text-[#F7F3EC]" : "text-[#7A7060] hover:text-[#2B2420]",
            )}
          >
            {t === "reserve" ? "방문 예약" : "픽업 주문"}
          </button>
        ))}
      </div>

      <form onSubmit={submit} className="flex flex-col gap-5">
        {tab === "reserve" ? (
          <div className="grid gap-4 sm:grid-cols-3">
            <label className="flex flex-col gap-1.5 text-sm text-[#7A7060]">
              날짜
              <input
                type="date"
                min={todayStr}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className={inputCls}
              />
            </label>
            <label className="flex flex-col gap-1.5 text-sm text-[#7A7060]">
              시간
              <select value={time} onChange={(e) => setTime(e.target.value)} className={inputCls}>
                <option value="">선택</option>
                {TIMES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1.5 text-sm text-[#7A7060]">
              인원
              <select value={people} onChange={(e) => setPeople(e.target.value)} className={inputCls}>
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n}>{n}명</option>
                ))}
              </select>
            </label>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {PICKUP_MENU.map((m) => (
              <div
                key={m.name}
                className="flex items-center justify-between border-b border-[#E3D9C8] py-3"
              >
                <div className="flex flex-col">
                  <span className="font-serif text-[#2B2420]">{m.name}</span>
                  <span className="text-sm text-[#8B5E3C]">{won(m.price)}</span>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setItem(m.name, -1)}
                    className="flex size-8 items-center justify-center rounded-full border border-[#C9BBA5] text-[#5C5347] transition-colors hover:border-[#8B5E3C] disabled:opacity-40"
                    disabled={!qty[m.name]}
                    aria-label={`${m.name} 빼기`}
                  >
                    <Minus className="size-4" />
                  </button>
                  <span className="w-5 text-center tabular-nums text-[#2B2420]">
                    {qty[m.name] ?? 0}
                  </span>
                  <button
                    type="button"
                    onClick={() => setItem(m.name, 1)}
                    className="flex size-8 items-center justify-center rounded-full border border-[#C9BBA5] text-[#5C5347] transition-colors hover:border-[#8B5E3C]"
                    aria-label={`${m.name} 담기`}
                  >
                    <Plus className="size-4" />
                  </button>
                </div>
              </div>
            ))}
            <div className="mt-2 flex items-baseline justify-between">
              <span className="text-[#7A7060]">합계 ({itemCount}개)</span>
              <span className="font-serif text-2xl text-[#2B2420] tabular-nums">{won(total)}</span>
            </div>
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5 text-sm text-[#7A7060]">
            이름
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="이름"
              className={inputCls}
            />
          </label>
          <label className="flex flex-col gap-1.5 text-sm text-[#7A7060]">
            연락처
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="010-0000-0000"
              inputMode="tel"
              className={inputCls}
            />
          </label>
        </div>

        {error && <p className="text-sm text-[#B4432E]">{error}</p>}

        <button
          type="submit"
          className="mt-1 rounded-full bg-[#8B5E3C] py-3 text-[#F7F3EC] transition-colors hover:bg-[#6F4A2E]"
        >
          {tab === "reserve" ? "예약 요청하기" : `주문하기${total ? ` · ${won(total)}` : ""}`}
        </button>
      </form>
    </div>
  );
}
