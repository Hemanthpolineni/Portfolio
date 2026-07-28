"use client";
import { ThemeProvider } from "./ThemeProvider";
import { SmoothScrollProvider } from "./SmoothScrollProvider";
import { CursorProvider } from "./CursorProvider";
import { UIProvider } from "@/context/ui-context";

/** Single client boundary composing all app providers (used by the server layout). */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <UIProvider>
        <SmoothScrollProvider>
          <CursorProvider>{children}</CursorProvider>
        </SmoothScrollProvider>
      </UIProvider>
    </ThemeProvider>
  );
}
