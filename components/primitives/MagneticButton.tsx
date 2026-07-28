"use client";
import { useMagnetic } from "@/hooks/useMagnetic";
import { cn } from "@/lib/utils";

interface Props {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  radius?: number;
}

/** Wrap any element to give it a magnetic pull toward the cursor (desktop only). */
export function Magnetic({ children, className, strength = 0.25, radius = 48 }: Props) {
  const ref = useMagnetic<HTMLDivElement>({ strength, radius });
  return (
    <div ref={ref} className={cn("inline-flex will-change-transform", className)}>
      {children}
    </div>
  );
}
