"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Plus, Heart } from "lucide-react";
import { useShop } from "./cart-provider";
import { won, type Product } from "./products";

const BASE = "/demo/yeobaek";

export function ProductCard({ p }: { p: Product }) {
  const { add, wishlist, toggleWish } = useShop();
  const wished = wishlist.includes(p.id);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.25 }}
      className="group"
    >
      <Link href={`${BASE}/products/${p.id}`} className="block">
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md bg-[#ECE7DD]">
          <Image
            src={p.image}
            alt={p.name}
            fill
            sizes="(max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
          {p.badge && (
            <span
              className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-medium tracking-wide ${
                p.badge === "NEW" ? "bg-[#A6603D] text-[#F6F3ED]" : "bg-[#232019] text-[#F6F3ED]"
              }`}
            >
              {p.badge}
            </span>
          )}
          <button
            aria-label="찜하기"
            onClick={(e) => {
              e.preventDefault();
              toggleWish(p.id);
            }}
            className="absolute right-3 top-3 grid size-8 place-items-center rounded-full bg-[#F6F3ED]/80 backdrop-blur transition-colors hover:bg-[#F6F3ED]"
          >
            <Heart className={`size-4 ${wished ? "fill-[#A6603D] text-[#A6603D]" : "text-[#5A5348]"}`} />
          </button>
          <button
            aria-label={`${p.name} 장바구니 담기`}
            onClick={(e) => {
              e.preventDefault();
              add({ id: p.id, name: p.name, price: p.price, option: p.colors[0], image: p.image });
            }}
            className="absolute bottom-3 right-3 grid size-10 translate-y-2 place-items-center rounded-full bg-[#F6F3ED] text-[#232019] opacity-0 shadow-md transition-all duration-300 hover:bg-[#A6603D] hover:text-[#F6F3ED] group-hover:translate-y-0 group-hover:opacity-100"
          >
            <Plus className="size-5" />
          </button>
        </div>
        <div className="mt-3.5">
          <h3 className="text-sm text-[#232019]">{p.name}</h3>
          <p className="mt-1 line-clamp-1 text-xs text-[#9A9284]">{p.desc}</p>
          <p className="mt-2 text-sm font-medium text-[#232019]">{won(p.price)}</p>
        </div>
      </Link>
    </motion.article>
  );
}
