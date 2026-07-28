"use client";
import { useRef, useState } from "react";
import { useUI } from "@/context/ui-context";
import { gsap, useGSAP } from "@/lib/gsap";
import { EASE, SECTIONS } from "@/lib/constants";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { getProfile } from "@/content/registry";

/** Status marking in the top-right of the sheet. */
const IMPRINT = "Initializing…";

/** One corner of the print registration frame. */
function CropMark({ className }: { className: string }) {
  return (
    <span aria-hidden className={`absolute size-5 ${className}`}>
      <span className="absolute inset-y-0 w-px bg-line" />
      <span className="absolute inset-x-0 h-px bg-line" />
    </span>
  );
}

/**
 * A contents page being typeset. Each entry is set twice — a ghost in the rule
 * colour and the solid weight clipped to zero width on top — and loading
 * progress drives the clip, so the entries ink in one after another rather
 * than a bar filling.
 */
export function Preloader() {
  const { setReady } = useUI();
  const reduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const inkRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const { location } = getProfile();

  useGSAP(
    () => {
      const finish = () => {
        setReady(true);
        setDone(true);
      };

      if (reduced) {
        finish();
        return;
      }

      const counter = { v: 0 };
      const total = SECTIONS.length;
      const tl = gsap.timeline({ onComplete: finish });

      tl.to(
        counter,
        {
          v: 100,
          duration: 1.9,
          ease: "power1.inOut",
          onUpdate: () => {
            const v = counter.v;
            setCount(Math.round(v));

            // Each entry owns an equal slice of the run and inks across it.
            inkRefs.current.forEach((el, i) => {
              if (!el) return;
              const start = (i / total) * 100;
              const local = Math.min(Math.max((v - start) / (100 / total), 0), 1);
              gsap.set(el, { clipPath: `inset(0 ${(1 - local) * 100}% 0 0)` });
            });
          },
        },
        0,
      );

      tl.to(".preloader-mark", { opacity: 0, scale: 0.6, duration: 0.4, ease: EASE.expo }, "+=0.12");
      tl.to(
        ".preloader-fade",
        { yPercent: -110, opacity: 0, duration: 0.5, ease: EASE.expo, stagger: 0.05 },
        "<",
      );
      tl.to(rootRef.current, { yPercent: -100, duration: 0.95, ease: EASE.expo }, "-=0.15");
    },
    { scope: rootRef, dependencies: [reduced] },
  );

  if (done) return null;

  // One contents entry, rendered identically for the ghost and the ink layer.
  const entry = (label: string, i: number) => (
    <>
      <span className="serif text-h2">{label}</span>
      <span aria-hidden className="mx-group mb-2 flex-1 border-b border-dotted border-current opacity-40" />
      <span className="label-mono text-current">{String(i + 1).padStart(2, "0")}</span>
    </>
  );

  return (
    <div
      ref={rootRef}
      role="status"
      aria-label={`Loading, ${count} percent`}
      className="fixed inset-0 z-10000 overflow-hidden bg-bg"
    >
      <div className="preloader-mark pointer-events-none absolute inset-5 md:inset-8">
        <CropMark className="left-0 top-0" />
        <CropMark className="right-0 top-0" />
        <CropMark className="bottom-0 left-0" />
        <CropMark className="bottom-0 right-0" />
      </div>

      <div className="container-x flex h-full flex-col justify-between py-block">
        <div className="mx-auto flex w-full max-w-384 items-baseline justify-between gap-group">
          <span className="preloader-fade label-mono">
            <span aria-hidden className="mr-2">
              §
            </span>
            Contents
          </span>
          <span className="preloader-fade label-mono">{IMPRINT}</span>
        </div>

        <div className="mx-auto w-full max-w-384">
          {SECTIONS.map((s, i) => (
            <div key={s.id} className="relative border-t border-line py-tight last:border-b">
              <div aria-hidden className="flex items-baseline text-line">{entry(s.label, i)}</div>
              <div
                ref={(el) => {
                  inkRefs.current[i] = el;
                }}
                aria-hidden
                className="absolute inset-x-0 top-0 flex items-baseline py-tight text-fg"
                style={{ clipPath: "inset(0 100% 0 0)" }}
              >
                {entry(s.label, i)}
              </div>
            </div>
          ))}
        </div>

        <div className="mx-auto flex w-full max-w-384 items-baseline justify-between gap-group">
          <span className="preloader-fade label-mono">{location}</span>
          <span className="preloader-fade label-mono tabular-nums">
            {String(count).padStart(3, "0")}
          </span>
        </div>
      </div>
    </div>
  );
}
