"use client";
import { useEffect, useRef } from "react";
import { useCursor } from "@/components/providers/CursorProvider";
import { useIsDesktop } from "@/hooks/useMediaQuery";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { lerp } from "@/lib/utils";
import { cn } from "@/lib/utils";

/** Custom dot + trailing ring cursor. Desktop + motion only. */
export function Cursor() {
  const cursor = useCursor();
  const isDesktop = useIsDesktop();
  const reduced = useReducedMotion();

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: -100, y: -100 });
  const ring = useRef({ x: -100, y: -100 });

  useEffect(() => {
    if (!isDesktop || reduced) return;
    document.documentElement.classList.add("cursor-none");

    const onMove = (e: MouseEvent) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
    };
    window.addEventListener("mousemove", onMove);

    let raf = 0;
    const loop = () => {
      ring.current.x = lerp(ring.current.x, target.current.x, 0.15);
      ring.current.y = lerp(ring.current.y, target.current.y, 0.15);
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${target.current.x}px, ${target.current.y}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.current.x}px, ${ring.current.y}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("cursor-none");
    };
  }, [isDesktop, reduced]);

  if (!isDesktop || reduced) return null;

  const variant = cursor?.variant ?? "default";
  const label = cursor?.label ?? "";
  const big = variant !== "default";

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[10001] -ml-[3px] -mt-[3px] size-1.5 rounded-full bg-fg mix-blend-difference"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className={cn(
          "pointer-events-none fixed left-0 top-0 z-[10001] grid place-items-center rounded-full border border-fg mix-blend-difference transition-[width,height,margin] duration-300 ease-out",
          big ? "-ml-10 -mt-10 size-20" : "-ml-[18px] -mt-[18px] size-9",
        )}
      >
        {label && (
          <span className="text-[10px] font-medium uppercase tracking-wide text-fg">
            {label}
          </span>
        )}
      </div>
    </>
  );
}
