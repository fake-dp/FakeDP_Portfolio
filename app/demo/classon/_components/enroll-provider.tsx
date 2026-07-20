"use client";

import {
  createContext, useCallback, useContext, useEffect, useMemo, useState,
} from "react";

export interface DemoUser { name: string; email: string }

interface EnrollCtx {
  enrolled: string[];
  enroll: (id: string) => void;
  isEnrolled: (id: string) => boolean;
  user: DemoUser | null;
  login: (email: string, name?: string) => void;
  logout: () => void;
  ready: boolean;
}

const Ctx = createContext<EnrollCtx | null>(null);

export function useEnroll() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useEnroll must be used within EnrollProvider");
  return c;
}

const K_ENROLL = "classon.enrolled";
const K_USER = "classon.user";

export function EnrollProvider({ children }: { children: React.ReactNode }) {
  const [enrolled, setEnrolled] = useState<string[]>([]);
  const [user, setUser] = useState<DemoUser | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        const e = localStorage.getItem(K_ENROLL);
        if (e) setEnrolled(JSON.parse(e));
        const u = localStorage.getItem(K_USER);
        if (u) setUser(JSON.parse(u));
      } catch {}
      setReady(true);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(K_ENROLL, JSON.stringify(enrolled));
  }, [enrolled, ready]);
  useEffect(() => {
    if (ready) localStorage.setItem(K_USER, JSON.stringify(user));
  }, [user, ready]);

  const enroll = useCallback((id: string) => {
    setEnrolled((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const login = useCallback((email: string, name?: string) => {
    setUser({ name: name || email.split("@")[0] || "학습자", email });
  }, []);
  const logout = useCallback(() => setUser(null), []);

  const value = useMemo<EnrollCtx>(
    () => ({
      enrolled,
      enroll,
      isEnrolled: (id: string) => enrolled.includes(id),
      user,
      login,
      logout,
      ready,
    }),
    [enrolled, enroll, user, login, logout, ready],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
