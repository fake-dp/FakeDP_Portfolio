"use client";

import {
  createContext, useCallback, useContext, useEffect, useMemo, useState,
} from "react";

interface EnrollCtx {
  enrolled: string[];
  enroll: (id: string) => void;
  isEnrolled: (id: string) => boolean;
  ready: boolean;
}

const Ctx = createContext<EnrollCtx | null>(null);

export function useEnroll() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useEnroll must be used within EnrollProvider");
  return c;
}

const KEY = "classon.enrolled";

export function EnrollProvider({ children }: { children: React.ReactNode }) {
  const [enrolled, setEnrolled] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        const raw = localStorage.getItem(KEY);
        if (raw) setEnrolled(JSON.parse(raw));
      } catch {}
      setReady(true);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify(enrolled));
  }, [enrolled, ready]);

  const enroll = useCallback((id: string) => {
    setEnrolled((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const value = useMemo<EnrollCtx>(
    () => ({
      enrolled,
      enroll,
      isEnrolled: (id: string) => enrolled.includes(id),
      ready,
    }),
    [enrolled, enroll, ready],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
