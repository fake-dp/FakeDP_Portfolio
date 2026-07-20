"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Ruler, ChevronDown, ChevronRight, Heart } from "lucide-react";
import { useCart } from "./cart-provider";
import { ProductCard } from "./product-card";
import { CAT_LABEL, SIZE_GUIDE, won, type Product } from "./products";

const BASE = "/demo/avec";

export function ProductView({ product, relatedItems }: { product: Product; relatedItems: Product[] }) {
  const router = useRouter();
  const { add, setOpen, wishlist, toggleWish } = useCart();
  const wished = wishlist.includes(product.id);
  const [color, setColor] = useState(product.colors[0].name);
  const [size, setSize] = useState<string | null>(product.sizes.length === 1 ? product.sizes[0] : null);
  const [guide, setGuide] = useState(false);
  const [warn, setWarn] = useState(false);

  const doAdd = (buyNow = false) => {
    if (!size) { setWarn(true); return; }
    add({ id: product.id, name: product.name, price: product.price, size, color, image: product.image });
    if (buyNow) { setOpen(false); router.push(`${BASE}/cart`); }
  };

  return (
    <div>
      <nav className="mb-8 flex items-center gap-1.5 text-xs text-[#A7A192]">
        <Link href={BASE} className="hover:text-[#4A463E]">HOME</Link>
        <ChevronRight className="size-3" />
        <Link href={`${BASE}/shop`} className="hover:text-[#4A463E]">SHOP</Link>
        <ChevronRight className="size-3" />
        <span className="text-[#4A463E]">{CAT_LABEL[product.category]}</span>
      </nav>

      <div className="grid gap-10 md:grid-cols-2 md:gap-14">
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#ECE8E0]">
          <Image src={product.image} alt={product.name} fill priority sizes="(max-width:768px) 100vw, 50vw" className="object-cover" />
          {product.badge && <span className="absolute left-4 top-4 bg-[#1A1A17] px-2.5 py-1 text-[10px] font-medium tracking-[0.1em] text-white">{product.badge}</span>}
        </div>

        <div>
          <p className="text-xs tracking-[0.2em] text-[#A7A192]">{CAT_LABEL[product.category].toUpperCase()}</p>
          <h1 className="mt-3 text-2xl text-[#1A1A17] md:text-3xl">{product.name}</h1>
          <p className="mt-4 text-xl text-[#1A1A17]">{won(product.price)}</p>
          <p className="mt-4 text-sm leading-relaxed text-[#6B6558]">{product.desc}</p>

          {/* color */}
          <div className="mt-8">
            <p className="mb-2.5 text-xs tracking-[0.1em] text-[#4A463E]">COLOR — <span className="text-[#1A1A17]">{color}</span></p>
            <div className="flex gap-2.5">
              {product.colors.map((c) => {
                const on = c.name === color;
                return (
                  <button key={c.name} onClick={() => setColor(c.name)} title={c.name}
                    className={`grid size-8 place-items-center rounded-full ring-1 transition-all ${on ? "ring-2 ring-[#1A1A17] ring-offset-2" : "ring-[#00000018]"}`}
                    style={{ backgroundColor: c.hex }}>
                    {on && <Check className="size-3.5" style={{ color: isLight(c.hex) ? "#1A1A17" : "#fff" }} />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* size */}
          <div className="mt-7">
            <div className="mb-2.5 flex items-center justify-between">
              <p className="text-xs tracking-[0.1em] text-[#4A463E]">SIZE</p>
              <button onClick={() => setGuide((v) => !v)} className="flex items-center gap-1 text-xs text-[#6B6558] hover:text-[#1A1A17]">
                <Ruler className="size-3.5" /> 사이즈 가이드
                <ChevronDown className={`size-3.5 transition-transform ${guide ? "rotate-180" : ""}`} />
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => {
                const on = s === size;
                return (
                  <button key={s} onClick={() => { setSize(s); setWarn(false); }}
                    className={`min-w-11 border px-3 py-2.5 text-sm transition-colors ${on ? "border-[#1A1A17] bg-[#1A1A17] text-white" : "border-[#E0DBD0] text-[#4A463E] hover:border-[#1A1A17]"}`}>
                    {s}
                  </button>
                );
              })}
            </div>
            {warn && <p className="mt-2 text-xs text-[#B4483E]">사이즈를 선택해주세요.</p>}

            <AnimatePresence>
              {guide && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  <table className="mt-4 w-full border-t border-[#1A1A17] text-xs">
                    <thead>
                      <tr className="text-[#6B6558]">
                        {SIZE_GUIDE.cols.map((c) => <th key={c} className="border-b border-[#E7E3DB] py-2 text-left font-medium">{c}</th>)}
                      </tr>
                    </thead>
                    <tbody>
                      {SIZE_GUIDE.rows.map((r) => (
                        <tr key={r[0]}>
                          {r.map((cell, i) => <td key={i} className="border-b border-[#EFEBE2] py-2 text-[#4A463E]">{cell}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p className="mt-2 text-[11px] text-[#A7A192]">{SIZE_GUIDE.note}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* actions */}
          <div className="mt-8 flex gap-2.5">
            <button aria-label="위시리스트" onClick={() => toggleWish(product.id)} className="grid w-14 shrink-0 place-items-center border border-[#E0DBD0] transition-colors hover:border-[#1A1A17]">
              <Heart className={`size-5 ${wished ? "fill-[#1A1A17] text-[#1A1A17]" : "text-[#4A463E]"}`} />
            </button>
            <button onClick={() => doAdd(false)} className="flex-1 border border-[#1A1A17] py-3.5 text-xs font-medium tracking-[0.1em] text-[#1A1A17] transition-colors hover:bg-[#F0ECE3]">백에 담기</button>
            <button onClick={() => doAdd(true)} className="flex-1 bg-[#1A1A17] py-3.5 text-xs font-medium tracking-[0.1em] text-white transition-colors hover:bg-[#333]">바로 구매</button>
          </div>

          {/* detail */}
          <dl className="mt-8 space-y-2 border-t border-[#E7E3DB] pt-6 text-sm">
            {product.detail.map((d) => (
              <div key={d.label} className="flex gap-4">
                <dt className="w-16 shrink-0 text-[#A7A192]">{d.label}</dt>
                <dd className="text-[#4A463E]">{d.value}</dd>
              </div>
            ))}
            <div className="flex gap-4"><dt className="w-16 shrink-0 text-[#A7A192]">배송</dt><dd className="text-[#4A463E]">10만원 이상 무료 · 교환/반품 14일 이내</dd></div>
          </dl>
        </div>
      </div>

      {/* related / 코디 */}
      <section className="mt-20 border-t border-[#E7E3DB] pt-14">
        <h2 className="mb-8 text-center text-lg tracking-[0.1em] text-[#1A1A17]">STYLE IT WITH</h2>
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {relatedItems.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      </section>
    </div>
  );
}

function isLight(hex: string) {
  const c = hex.replace("#", "");
  const r = parseInt(c.slice(0, 2), 16), g = parseInt(c.slice(2, 4), 16), b = parseInt(c.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 150;
}
