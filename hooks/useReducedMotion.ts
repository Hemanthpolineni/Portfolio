"use client";
import { useMediaQuery } from "@/hooks/useMediaQuery";

/**
 * True when the user prefers reduced motion.
 * Motion code must respect this: set end-states, skip non-essential timelines.
 */
export function useReducedMotion(): boolean {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}
