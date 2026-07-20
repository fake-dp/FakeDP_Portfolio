"use client";

import {
  createContext, useCallback, useContext, useEffect, useMemo, useState,
} from "react";

export interface CartLine {
  key: string;
  id: string;
  name: string;
  price: number;
  size: string;
  color: string;
  image: string;
  qty: number;
}
export interface DemoUser { name: string; email: string }

interface CartCtx {
  lines: CartLine[];
  count: number;
  total: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (item: Omit<CartLine, "key" | "qty">, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  wishlist: string[];
  toggleWish: (id: string) => void;
  user: DemoUser | null;
  login: (email: string, name?: string) => void;
  logout: () => void;
  ready: boolean;
}

const Ctx = createContext<CartCtx | null>(null);
export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used within CartProvider");
  return c;
}

const K = { cart: "avec.cart", wish: "avec.wish", user: "avec.user" };
function read<T>(key: string, fb: T): T {
  try { const r = localStorage.getItem(key); return r ? (JSON.parse(r) as T) : fb; } catch { return fb; }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [user, setUser] = useState<DemoUser | null>(null);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setLines(read<CartLine[]>(K.cart, []));
      setWishlist(read<string[]>(K.wish, []));
      setUser(read<DemoUser | null>(K.user, null));
      setReady(true);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => { if (ready) localStorage.setItem(K.cart, JSON.stringify(lines)); }, [lines, ready]);
  useEffect(() => { if (ready) localStorage.setItem(K.wish, JSON.stringify(wishlist)); }, [wishlist, ready]);
  useEffect(() => { if (ready) localStorage.setItem(K.user, JSON.stringify(user)); }, [user, ready]);

  const add = useCallback((item: Omit<CartLine, "key" | "qty">, qty = 1) => {
    const key = `${item.id}__${item.size}__${item.color}`;
    setLines((prev) => {
      const i = prev.findIndex((l) => l.key === key);
      if (i >= 0) { const next = [...prev]; next[i] = { ...next[i], qty: next[i].qty + qty }; return next; }
      return [...prev, { ...item, key, qty }];
    });
    setOpen(true);
  }, []);
  const setQty = useCallback((key: string, qty: number) => {
    setLines((prev) => prev.flatMap((l) => (l.key === key ? (qty <= 0 ? [] : [{ ...l, qty }]) : [l])));
  }, []);
  const remove = useCallback((key: string) => setLines((prev) => prev.filter((l) => l.key !== key)), []);
  const clear = useCallback(() => setLines([]), []);
  const toggleWish = useCallback((id: string) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, []);
  const login = useCallback((email: string, name?: string) => {
    setUser({ name: name || email.split("@")[0] || "고객", email });
  }, []);
  const logout = useCallback(() => setUser(null), []);

  const value = useMemo<CartCtx>(() => {
    const count = lines.reduce((s, l) => s + l.qty, 0);
    const total = lines.reduce((s, l) => s + l.qty * l.price, 0);
    return { lines, count, total, open, setOpen, add, setQty, remove, clear, wishlist, toggleWish, user, login, logout, ready };
  }, [lines, open, add, setQty, remove, clear, wishlist, toggleWish, user, login, logout, ready]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
