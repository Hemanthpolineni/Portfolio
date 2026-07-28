"use client";
import type { ElementType, ReactNode } from "react";
import { Reveal } from "./Reveal";

/** Masked rise-in reveal for headings. Reduced-motion safe. */
export function AnimatedHeading({
  children,
  as,
  className,
  delay = 0,
  immediate = false,
  play = true,
}: {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  delay?: number;
  immediate?: boolean;
  play?: boolean;
}) {
  return (
    <Reveal
      as={as ?? "h2"}
      variant="mask"
      className={className}
      delay={delay}
      immediate={immediate}
      play={play}
    >
      {children}
    </Reveal>
  );
}
