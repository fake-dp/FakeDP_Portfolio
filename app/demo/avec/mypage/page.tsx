"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Package, Heart, Ticket, User, LogOut } from "lucide-react";
import { useCart } from "../_components/cart-provider";
import { ProductCard } from "../_components/product-card";
import { PRODUCTS, won } from "../_components/products";

const BASE = "/demo/avec";

const ORDERS = [
  { no: "20260118-0021", date: "2026.01.18", items: "오버사이즈 울 코트 외 1건", total: 268000, status: "배송완료" },
  { no: "20251230-0088", date: "2025.12.30", items: "캐시미어 블렌드 니트", total: 98000, status: "배송완료" },
];
const COUPONS = [
  { name: "웰컴 10% 할인", cond: "첫 구매 · 코드 WELCOME", expire: "2026.12.31" },
  { name: "무료배송 쿠폰", cond: "5만원 이상", expire: "2026.06.30" },
];
type Tab = "orders" | "wish" | "coupon" | "profile";
const MENU: { key: Tab; label: string; icon: typeof Package }[] = [
  { key: "orders", label: "주문내역", icon: Package },
  { key: "wish", label: "위시리스트", icon: Heart },
  { key: "coupon", label: "쿠폰", icon: Ticket },
  { key: "profile", label: "회원정보", icon: User },
];

export default function MyPage() {
  const router = useRouter();
  const { user, logout, wishlist, ready } = useCart();
  const [tab, setTab] = useState<Tab>("orders");

  if (ready && !user) {
    return (
      <main className="mx-auto flex max-w-sm flex-col items-center px-6 py-28 text-center">
        <User className="size-10 text-[#B7B1A2]" strokeWidth={1.2} />
        <h1 className="mt-5 text-lg tracking-[0.1em] text-[#1A1A17]">SIGN IN REQUIRED</h1>
        <p className="mt-2 text-sm text-[#8A857C]">마이페이지는 로그인 후 이용할 수 있어요.</p>
        <Link href={`${BASE}/login`} className="mt-7 bg-[#1A1A17] px-7 py-3 text-xs font-medium tracking-[0.1em] text-white transition-colors hover:bg-[#333]">SIGN IN</Link>
      </main>
    );
  }

  const wished = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <main className="mx-auto max-w-6xl px-5 py-12 md:px-6 md:py-16">
      <h1 className="mb-8 font-[family-name:var(--font-avec-display)] text-3xl tracking-[0.15em] text-[#1A1A17] md:text-4xl">MY PAGE</h1>
      <div className="grid gap-8 md:grid-cols-[220px_1fr]">
        <aside>
          <div className="border border-[#E7E3DB] p-5">
            <div className="flex items-center gap-3">
              <div className="grid size-11 place-items-center rounded-full bg-[#1A1A17] font-[family-name:var(--font-avec-display)] text-lg text-white">{user?.name.slice(0, 1).toUpperCase()}</div>
              <div className="min-w-0"><p className="truncate text-[#1A1A17]">{user?.name}님</p><p className="truncate text-xs text-[#A7A192]">{user?.email}</p></div>
            </div>
          </div>
          <nav className="mt-3 space-y-1">
            {MENU.map((m) => (
              <button key={m.key} onClick={() => setTab(m.key)} className={`flex w-full items-center gap-2.5 px-4 py-2.5 text-sm transition-colors ${tab === m.key ? "bg-[#1A1A17] text-white" : "text-[#4A463E] hover:bg-[#F0ECE3]"}`}>
                <m.icon className="size-4" />{m.label}
              </button>
            ))}
            <button onClick={() => { logout(); router.push(BASE); }} className="flex w-full items-center gap-2.5 px-4 py-2.5 text-sm text-[#A7A192] transition-colors hover:bg-[#F0ECE3] hover:text-[#1A1A17]"><LogOut className="size-4" />로그아웃</button>
          </nav>
        </aside>

        <section className="min-h-[300px]">
          {tab === "orders" && (
            <div>
              <h2 className="mb-5 text-sm tracking-[0.1em] text-[#1A1A17]">ORDERS</h2>
              <ul className="divide-y divide-[#E7E3DB] border-y border-[#E7E3DB]">
                {ORDERS.map((o) => (
                  <li key={o.no} className="flex items-center justify-between gap-4 py-5">
                    <div><p className="text-xs text-[#A7A192]">{o.date} · {o.no}</p><p className="mt-1 text-[#1A1A17]">{o.items}</p><p className="mt-1 text-sm text-[#4A463E]">{won(o.total)}</p></div>
                    <span className="shrink-0 bg-[#F0ECE3] px-3 py-1 text-xs text-[#4A463E]">{o.status}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-[#A7A192]">* 데모용 샘플 주문내역입니다.</p>
            </div>
          )}
          {tab === "wish" && (
            <div>
              <h2 className="mb-5 text-sm tracking-[0.1em] text-[#1A1A17]">WISHLIST {wished.length}</h2>
              {wished.length === 0 ? (
                <div className="border border-dashed border-[#E0DBD0] py-16 text-center text-sm text-[#A7A192]">찜한 상품이 없어요.<br /><Link href={`${BASE}/shop`} className="mt-3 inline-block text-[#1A1A17] underline underline-offset-2">쇼핑하러 가기</Link></div>
              ) : (
                <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-3">{wished.map((p) => <ProductCard key={p.id} p={p} />)}</div>
              )}
            </div>
          )}
          {tab === "coupon" && (
            <div>
              <h2 className="mb-5 text-sm tracking-[0.1em] text-[#1A1A17]">COUPONS {COUPONS.length}</h2>
              <div className="space-y-3">
                {COUPONS.map((c) => (
                  <div key={c.name} className="flex items-center gap-4 border border-[#E7E3DB] p-5">
                    <Ticket className="size-7 shrink-0 text-[#1A1A17]" strokeWidth={1.4} />
                    <div className="flex-1"><p className="text-[#1A1A17]">{c.name}</p><p className="mt-0.5 text-xs text-[#A7A192]">{c.cond}</p></div>
                    <span className="text-xs text-[#A7A192]">~{c.expire}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {tab === "profile" && (
            <div>
              <h2 className="mb-5 text-sm tracking-[0.1em] text-[#1A1A17]">PROFILE</h2>
              <table className="w-full border-t border-[#1A1A17] text-sm">
                <tbody>
                  <Row k="이름" v={`${user?.name}`} /><Row k="이메일" v={`${user?.email}`} /><Row k="등급" v="일반 회원" /><Row k="적립금" v={won(3000)} />
                </tbody>
              </table>
              <p className="mt-4 text-xs text-[#A7A192]">* 데모용 회원정보입니다.</p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <tr className="border-b border-[#EFEBE2]"><th className="w-28 bg-[#F0ECE3] px-4 py-3 text-left font-medium text-[#4A463E]">{k}</th><td className="px-4 py-3 text-[#4A463E]">{v}</td></tr>
  );
}
