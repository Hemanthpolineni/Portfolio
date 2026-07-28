"use client";
import { motion } from "motion/react";
import type { ElementType, ReactNode } from "react";
import { DUR, EASE_MOTION } from "@/lib/constants";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface Props {
  children: ReactNode;
  /** Rendered element for the outer wrapper. Defaults to a div. */
  as?: ElementType;
  className?: string;
  /**
   * `mask` — rises out of an overflow-hidden mask. For headings.
   * `fade` — opacity plus a short rise. For body copy and meta rows.
   */
  variant?: "mask" | "fade";
  delay?: number;
  /** Play on mount instead of on scroll — for anything above the fold. */
  immediate?: boolean;
  /** Gate playback, e.g. until the preloader is done. */
  play?: boolean;
}

/**
 * The single reveal primitive. Animates the element as a whole rather than
 * splitting its text, so nested markup (the serif-italic <em> accents) survives
 * intact and there are no per-character DOM rewrites to undo.
 */
export function Reveal({
  children,
  as,
  className,
  variant = "fade",
  delay = 0,
  immediate = false,
  play = true,
}: Props) {
  const Comp = (as ?? "div") as ElementType;
  const reduced = useReducedMotion();
  const masked = variant === "mask";

  // Reduced motion (or gated off before its turn): render the end state.
  if (reduced) {
    return <Comp className={className}>{children}</Comp>;
  }

  const hidden = masked ? { y: "110%" } : { opacity: 0, y: 16 };
  const shown = masked ? { y: "0%" } : { opacity: 1, y: 0 };

  const transition = {
    duration: masked ? DUR.reveal : DUR.base,
    ease: EASE_MOTION.expo,
    delay,
  };

  const motionProps = immediate
    ? { initial: hidden, animate: play ? shown : hidden }
    : { initial: hidden, whileInView: shown, viewport: { once: true, amount: 0.2 } };

  return (
    <Comp
      className={cn(
        // The mask clips descenders, so pad and pull back by the same amount.
        masked && "block overflow-hidden pb-[0.12em] [margin-bottom:-0.12em]",
        className,
      )}
    >
      <motion.span className="block" transition={transition} {...motionProps}>
        {children}
      </motion.span>
    </Comp>
  );
}
