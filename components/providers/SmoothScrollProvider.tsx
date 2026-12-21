"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type Lenis from "lenis";


const LenisContext = createContext<Lenis | null>(null);

/** Access the shared Lenis instance (null when reduced-motion / not ready). */
export function useLenis(): Lenis | null {
  return useContext(LenisContext);
}

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const mouse = window.matchMedia("(pointer: fine)");
    let disposed = false;
    let instance: Lenis | undefined;

    async function enable() {
      const { default: SmoothScroll } = await import("lenis");
      if (disposed || !mouse.matches) return;
      instance = new SmoothScroll({ lerp: 0.1, smoothWheel: true, autoRaf: true });
      setLenis(instance);
    }

    if (mouse.matches) void enable();
    return () => {
      disposed = true;
      instance?.destroy();
      setLenis(null);
    };
  }, [reduced]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
