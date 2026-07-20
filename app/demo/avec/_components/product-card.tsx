"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useCart } from "./cart-provider";
import { won, type Product } from "./products";

const BASE = "/demo/avec";

export function ProductCard({ p }: { p: Product }) {
  const { wishlist, toggleWish } = useCart();
  const wished = wishlist.includes(p.id);

  return (
    <motion.article layout initial={false} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.25 }} className="group">
      <Link href={`${BASE}/products/${p.id}`} className="block">
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#ECE8E0]">
          <Image src={p.image} alt={p.name} fill sizes="(max-width:1024px) 50vw, 25vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
          {p.badge && <span className="absolute left-3 top-3 bg-[#1A1A17] px-2 py-1 text-[10px] font-medium tracking-[0.1em] text-white">{p.badge}</span>}
          <button
            aria-label="위시리스트"
            onClick={(e) => { e.preventDefault(); toggleWish(p.id); }}
            className="absolute right-3 top-3 grid size-8 place-items-center rounded-full bg-white/70 backdrop-blur transition-colors hover:bg-white"
          >
            <Heart className={`size-4 ${wished ? "fill-[#1A1A17] text-[#1A1A17]" : "text-[#4A463E]"}`} />
          </button>
        </div>
        <div className="mt-3">
          <h3 className="text-sm text-[#1A1A17]">{p.name}</h3>
          <p className="mt-1 text-sm text-[#4A463E]">{won(p.price)}</p>
          <div className="mt-2 flex gap-1.5">
            {p.colors.map((c) => (
              <span key={c.name} title={c.name} className="size-3 rounded-full ring-1 ring-[#00000014]" style={{ backgroundColor: c.hex }} />
            ))}
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
