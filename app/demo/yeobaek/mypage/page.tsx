"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Package, Heart, Ticket, User, LogOut } from "lucide-react";
import { useShop } from "../_components/cart-provider";
import { ProductCard } from "../_components/product-card";
import { PRODUCTS, won } from "../_components/products";

const BASE = "/demo/yeobaek";

const ORDERS = [
  { no: "20260628-0012", date: "2026.06.28", items: "무유 도자 접시 4P 외 1건", total: 60000, status: "배송완료" },
  { no: "20260601-0034", date: "2026.06.01", items: "무드 세라믹 조명", total: 89000, status: "배송완료" },
];

const COUPONS = [
  { name: "웰컴 10% 할인", cond: "첫 구매 · 코드 WELCOME", expire: "2026.12.31" },
  { name: "3,000원 배송비 지원", cond: "3만원 이상 구매 시", expire: "2026.08.31" },
];

type Tab = "orders" | "wish" | "coupon" | "profile";

const MENU: { key: Tab; label: string; icon: typeof Package }[] = [
  { key: "orders", label: "주문내역", icon: Package },
  { key: "wish", label: "찜한 상품", icon: Heart },
  { key: "coupon", label: "쿠폰", icon: Ticket },
  { key: "profile", label: "회원정보", icon: User },
];

export default function MyPage() {
  const router = useRouter();
  const { user, logout, wishlist, ready } = useShop();
  const [tab, setTab] = useState<Tab>("orders");

  if (ready && !user) {
    return (
      <main className="mx-auto flex max-w-md flex-col items-center px-6 py-28 text-center">
        <User className="size-10 text-[#B4AC9D]" strokeWidth={1.2} />
        <h1 className="mt-5 font-[family-name:var(--font-yeobaek-serif)] text-2xl text-[#232019]">
          로그인이 필요해요
        </h1>
        <p className="mt-2 text-sm text-[#7A7263]">마이페이지는 로그인 후 이용할 수 있어요.</p>
        <Link
          href={`${BASE}/login`}
          className="mt-7 bg-[#232019] px-7 py-3 text-sm text-[#F6F3ED] transition-colors hover:bg-[#3A342A]"
        >
          로그인하기
        </Link>
      </main>
    );
  }

  const wished = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <main className="mx-auto max-w-6xl px-5 py-12 md:px-6 md:py-16">
      <h1 className="mb-8 font-[family-name:var(--font-yeobaek-serif)] text-3xl text-[#232019] md:text-4xl">
        마이페이지
      </h1>

      <div className="grid gap-8 md:grid-cols-[240px_1fr]">
        {/* sidebar */}
        <aside>
          <div className="rounded-lg border border-[#E4DDD0] bg-[#F6F3ED] p-5">
            <div className="flex items-center gap-3">
              <div className="grid size-12 place-items-center rounded-full bg-[#232019] font-[family-name:var(--font-yeobaek-serif)] text-lg text-[#F6F3ED]">
                {user?.name.slice(0, 1).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="truncate text-[#232019]">{user?.name}님</p>
                <p className="truncate text-xs text-[#9A9284]">{user?.email}</p>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[#E4DDD0] pt-4 text-center">
              <Stat label="주문" value={ORDERS.length} />
              <Stat label="찜" value={wishlist.length} />
              <Stat label="쿠폰" value={COUPONS.length} />
            </div>
          </div>

          <nav className="mt-4 space-y-1">
            {MENU.map((m) => (
              <button
                key={m.key}
                onClick={() => setTab(m.key)}
                className={`flex w-full items-center gap-2.5 rounded-md px-4 py-2.5 text-sm transition-colors ${
                  tab === m.key
                    ? "bg-[#232019] text-[#F6F3ED]"
                    : "text-[#5A5348] hover:bg-[#EFEAE0]"
                }`}
              >
                <m.icon className="size-4" />
                {m.label}
              </button>
            ))}
            <button
              onClick={() => {
                logout();
                router.push(BASE);
              }}
              className="flex w-full items-center gap-2.5 rounded-md px-4 py-2.5 text-sm text-[#9A9284] transition-colors hover:bg-[#EFEAE0] hover:text-[#B4726A]"
            >
              <LogOut className="size-4" />
              로그아웃
            </button>
          </nav>
        </aside>

        {/* content */}
        <section className="min-h-[300px]">
          {tab === "orders" && (
            <div>
              <h2 className="mb-5 text-lg text-[#232019]">주문내역</h2>
              <ul className="divide-y divide-[#E4DDD0] border-y border-[#E4DDD0]">
                {ORDERS.map((o) => (
                  <li key={o.no} className="flex items-center justify-between gap-4 py-5">
                    <div>
                      <p className="text-xs text-[#9A9284]">{o.date} · {o.no}</p>
                      <p className="mt-1 text-[#232019]">{o.items}</p>
                      <p className="mt-1 text-sm text-[#5A5348]">{won(o.total)}</p>
                    </div>
                    <span className="shrink-0 rounded-full bg-[#EFEAE0] px-3 py-1 text-xs text-[#5A5348]">
                      {o.status}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-[#9A9284]">* 데모용 샘플 주문내역입니다.</p>
            </div>
          )}

          {tab === "wish" && (
            <div>
              <h2 className="mb-5 text-lg text-[#232019]">찜한 상품 {wished.length}</h2>
              {wished.length === 0 ? (
                <div className="rounded-lg border border-dashed border-[#E4DDD0] py-16 text-center text-sm text-[#9A9284]">
                  아직 찜한 상품이 없어요.
                  <br />
                  <Link href={`${BASE}/shop`} className="mt-3 inline-block text-[#A6603D] underline underline-offset-2">
                    상품 보러가기
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-x-5 gap-y-9 lg:grid-cols-3">
                  {wished.map((p) => (
                    <ProductCard key={p.id} p={p} />
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === "coupon" && (
            <div>
              <h2 className="mb-5 text-lg text-[#232019]">보유 쿠폰 {COUPONS.length}</h2>
              <div className="space-y-3">
                {COUPONS.map((c) => (
                  <div
                    key={c.name}
                    className="flex items-center gap-4 rounded-lg border border-[#E4DDD0] bg-[#F6F3ED] p-5"
                  >
                    <Ticket className="size-7 shrink-0 text-[#A6603D]" strokeWidth={1.4} />
                    <div className="flex-1">
                      <p className="text-[#232019]">{c.name}</p>
                      <p className="mt-0.5 text-xs text-[#9A9284]">{c.cond}</p>
                    </div>
                    <span className="text-xs text-[#9A9284]">~{c.expire}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "profile" && (
            <div>
              <h2 className="mb-5 text-lg text-[#232019]">회원정보</h2>
              <table className="w-full border-t border-[#232019] text-sm">
                <tbody>
                  <Row label="이름" value={`${user?.name}`} />
                  <Row label="이메일" value={`${user?.email}`} />
                  <Row label="등급" value="일반 회원" />
                  <Row label="적립금" value={won(2400)} />
                </tbody>
              </table>
              <p className="mt-4 text-xs text-[#9A9284]">* 데모용 회원정보입니다.</p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <p className="font-[family-name:var(--font-yeobaek-serif)] text-xl text-[#232019]">{value}</p>
      <p className="mt-0.5 text-xs text-[#9A9284]">{label}</p>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <tr className="border-b border-[#E4DDD0]">
      <th className="w-32 bg-[#EFEAE0] px-4 py-3 text-left font-medium text-[#5A5348]">{label}</th>
      <td className="px-4 py-3 text-[#4A4438]">{value}</td>
    </tr>
  );
}
