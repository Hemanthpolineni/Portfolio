"use client";
import type { ElementType, ReactNode } from "react";
import { Reveal } from "./Reveal";

/** Fade + rise reveal for paragraphs and copy blocks. Reduced-motion safe. */
export function RevealText({
  children,
  as,
  className,
  delay = 0,
}: {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  delay?: number;
}) {
  return (
    <Reveal as={as ?? "p"} variant="fade" className={className} delay={delay}>
      {children}
    </Reveal>
  );
}
