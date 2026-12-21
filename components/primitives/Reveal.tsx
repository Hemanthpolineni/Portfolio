import type { CSSProperties, ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface Props {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  variant?: "mask" | "fade";
  delay?: number;
  immediate?: boolean;
}

// The server renders readable content even when CSS animations are unavailable.
export function Reveal({ children, as: Tag = "div", variant = "fade", delay = 0, immediate, className }: Props) {
  return (
    <Tag
      className={cn(immediate ? "enter-now" : "enter-on-scroll", className)}
      style={{ "--rise": variant === "mask" ? "0.22em" : "8px", "--delay": `${delay}s` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
