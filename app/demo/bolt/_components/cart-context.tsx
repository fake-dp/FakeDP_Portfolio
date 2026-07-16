"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

export type CartItem = { key: string; name: string; price: number; qty: number };

type CartCtx = {
  items: CartItem[];
  count: number;
  total: number;
  add: (item: { key: string; name: string; price: number }) => void;
  inc: (key: string) => void;
  dec: (key: string) => void;
  clear: () => void;
  /** 방금 담긴 것 알림 (nonce가 바뀔 때마다 토스트 트리거) */
  flash: { name: string; nonce: number } | null;
};

const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [flash, setFlash] = useState<{ name: string; nonce: number } | null>(null);

  const add = useCallback((item: { key: string; name: string; price: number }) => {
    setItems((prev) => {
      const found = prev.find((i) => i.key === item.key);
      if (found) return prev.map((i) => (i.key === item.key ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { ...item, qty: 1 }];
    });
    setFlash((f) => ({ name: item.name, nonce: (f?.nonce ?? 0) + 1 }));
  }, []);

  const inc = useCallback((key: string) => {
    setItems((prev) => prev.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i)));
  }, []);

  const dec = useCallback((key: string) => {
    setItems((prev) =>
      prev.map((i) => (i.key === key ? { ...i, qty: i.qty - 1 } : i)).filter((i) => i.qty > 0),
    );
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<CartCtx>(() => {
    const count = items.reduce((s, i) => s + i.qty, 0);
    const total = items.reduce((s, i) => s + i.qty * i.price, 0);
    return { items, count, total, add, inc, dec, clear, flash };
  }, [items, add, inc, dec, clear, flash]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
