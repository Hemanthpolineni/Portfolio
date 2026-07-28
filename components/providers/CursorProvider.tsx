"use client";
import { createContext, useCallback, useContext, useState } from "react";

export type CursorVariant = "default" | "hover" | "view";

interface CursorContextValue {
  variant: CursorVariant;
  label: string;
  set: (variant: CursorVariant, label?: string) => void;
  reset: () => void;
}

const CursorContext = createContext<CursorContextValue | null>(null);

export function CursorProvider({ children }: { children: React.ReactNode }) {
  const [variant, setVariant] = useState<CursorVariant>("default");
  const [label, setLabel] = useState("");

  const set = useCallback((v: CursorVariant, l = "") => {
    setVariant(v);
    setLabel(l);
  }, []);

  const reset = useCallback(() => {
    setVariant("default");
    setLabel("");
  }, []);

  return (
    <CursorContext.Provider value={{ variant, label, set, reset }}>
      {children}
    </CursorContext.Provider>
  );
}

/** Safe accessor — returns null outside the provider (touch/SSR paths). */
export function useCursor(): CursorContextValue | null {
  return useContext(CursorContext);
}
