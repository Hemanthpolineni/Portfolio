"use client";
import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { DUR, EASE } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface Props {
  src?: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Shown in the generated placeholder when no src is provided. */
  index?: string;
}

/** Clip-path wipe + inner scale reveal. Falls back to a monochrome placeholder. */
export function ImageReveal({
  src,
  alt,
  className,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority,
  index,
}: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const tl = gsap.timeline({
        scrollTrigger: { trigger: wrap.current, start: "top 88%" },
      });
      tl.fromTo(
        wrap.current,
        { clipPath: "inset(0 0 100% 0)" },
        { clipPath: "inset(0 0 0% 0)", duration: DUR.slow, ease: EASE.expo },
      ).fromTo(
        inner.current,
        { scale: 1.25 },
        { scale: 1, duration: DUR.slow, ease: EASE.expo },
        0,
      );
    },
    { scope: wrap },
  );

  return (
    <div ref={wrap} className={cn("relative overflow-hidden rounded-[10px] bg-card", className)}>
      <div ref={inner} className="absolute inset-0">
        {src ? (
          <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
        ) : (
          <div
            role="img"
            aria-label={alt}
            className="grid h-full w-full place-items-center bg-gradient-to-br from-card via-bg to-card"
          >
            <span className="font-mono text-6xl text-line select-none">{index ?? "—"}</span>
          </div>
        )}
      </div>
    </div>
  );
}
