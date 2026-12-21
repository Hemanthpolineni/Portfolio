"use client";
import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

/** Seamless infinite marquee (pauses on hover). Decorative — hidden from a11y tree. */
export function Marquee({
  items,
  duration = 55,
  reverse = false,
  className,
}: {
  items: string[];
  duration?: number;
  reverse?: boolean;
  className?: string;
}) {
  const [paused, setPaused] = useState(false);
  const doubled = [...items, ...items];
  return (
    <div className="relative">
      <button className="absolute right-4 top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-line bg-bg motion-reduce:hidden"
        aria-label={paused ? "Play technology list" : "Pause technology list"} onClick={() => setPaused(!paused)}>
        {paused ? <Play size={14} /> : <Pause size={14} />}
      </button>
    <div className={cn("marquee", className)} data-reverse={reverse} aria-hidden="true">
      <div
        className="marquee-track"
        style={{ animationPlayState: paused ? "paused" : undefined, "--marquee-duration": `${duration}s` } as React.CSSProperties}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            data-copy={i >= items.length ? "" : undefined}
            className="serif inline-flex items-center gap-12 pr-12 text-h2"
          >
            {item}
            <span aria-hidden className="serif-italic text-[0.6em] text-muted">
              ⁘
            </span>
          </span>
        ))}
      </div>
    </div>
    </div>
  );
}
