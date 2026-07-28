"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

interface Options {
  /** Fraction of the cursor offset applied as translation. */
  strength?: number;
  /** Padding (px) around the element's edges that activates the pull. */
  radius?: number;
  /** Max travel (px) in any direction — keeps wide elements from chasing. */
  max?: number;
}

/**
 * Subtle magnetic pull toward the cursor (desktop only).
 * Activation is a tight rectangle around the element's real bounds, and travel
 * is clamped, so wide buttons don't lunge across the screen.
 */
export function useMagnetic<T extends HTMLElement>({
  strength = 0.25,
  radius = 48,
  max = 26,
}: Options = {}) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const inZone =
        e.clientX >= rect.left - radius &&
        e.clientX <= rect.right + radius &&
        e.clientY >= rect.top - radius &&
        e.clientY <= rect.bottom + radius;

      if (inZone) {
        const dx = e.clientX - (rect.left + rect.width / 2);
        const dy = e.clientY - (rect.top + rect.height / 2);
        gsap.to(el, {
          x: gsap.utils.clamp(-max, max, dx * strength),
          y: gsap.utils.clamp(-max, max, dy * strength),
          duration: 0.4,
          ease: "power3.out",
        });
      } else {
        gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.3)" });
      }
    };

    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("mousemove", onMove);
      gsap.killTweensOf(el);
    };
  }, [strength, radius, max]);

  return ref;
}
