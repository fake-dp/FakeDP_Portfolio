"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export interface CartLine {
  key: string; // id + option 조합 (동일 상품·옵션 병합)
  id: string;
  name: string;
  price: number;
  option: string;
  image: string;
  qty: number;
}

export interface DemoUser {
  name: string;
  email: string;
}

interface CartContextValue {
  // cart
  lines: CartLine[];
  count: number;
  total: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (item: Omit<CartLine, "key" | "qty">, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  // wishlist
  wishlist: string[];
  toggleWish: (id: string) => void;
  // auth (mock)
  user: DemoUser | null;
  login: (email: string) => void;
  logout: () => void;
  ready: boolean;
}

const CartContext = createContext<CartContextValue | null>(null);

export function useShop() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useShop must be used within CartProvider");
  return ctx;
}
// 하위 호환: 기존 useCart 이름 유지
export const useCart = useShop;

const LS = {
  cart: "yeobaek.cart",
  wish: "yeobaek.wish",
  user: "yeobaek.user",
};

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [user, setUser] = useState<DemoUser | null>(null);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  // 최초 마운트 시 localStorage에서 복원 (SSR 하이드레이션 mismatch 방지).
  // rAF로 감싸 effect 내 동기 setState 경고 회피(코드베이스 패턴).
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setLines(read<CartLine[]>(LS.cart, []));
      setWishlist(read<string[]>(LS.wish, []));
      setUser(read<DemoUser | null>(LS.user, null));
      setReady(true);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  // 변경 시 저장 (복원 완료 후에만)
  useEffect(() => {
    if (ready) localStorage.setItem(LS.cart, JSON.stringify(lines));
  }, [lines, ready]);
  useEffect(() => {
    if (ready) localStorage.setItem(LS.wish, JSON.stringify(wishlist));
  }, [wishlist, ready]);
  useEffect(() => {
    if (ready) localStorage.setItem(LS.user, JSON.stringify(user));
  }, [user, ready]);

  const add = useCallback((item: Omit<CartLine, "key" | "qty">, qty = 1) => {
    const key = `${item.id}__${item.option}`;
    setLines((prev) => {
      const idx = prev.findIndex((l) => l.key === key);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + qty };
        return next;
      }
      return [...prev, { ...item, key, qty }];
    });
    setOpen(true);
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setLines((prev) =>
      prev.flatMap((l) =>
        l.key === key ? (qty <= 0 ? [] : [{ ...l, qty }]) : [l],
      ),
    );
  }, []);

  const remove = useCallback((key: string) => {
    setLines((prev) => prev.filter((l) => l.key !== key));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const toggleWish = useCallback((id: string) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }, []);

  const login = useCallback((email: string) => {
    const name = email.split("@")[0] || "고객";
    setUser({ name, email });
  }, []);

  const logout = useCallback(() => setUser(null), []);

  const value = useMemo<CartContextValue>(() => {
    const count = lines.reduce((s, l) => s + l.qty, 0);
    const total = lines.reduce((s, l) => s + l.qty * l.price, 0);
    return {
      lines,
      count,
      total,
      open,
      setOpen,
      add,
      setQty,
      remove,
      clear,
      wishlist,
      toggleWish,
      user,
      login,
      logout,
      ready,
    };
  }, [lines, open, add, setQty, remove, clear, wishlist, toggleWish, user, login, logout, ready]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
