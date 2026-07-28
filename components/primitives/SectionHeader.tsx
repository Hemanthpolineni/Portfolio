import { Label } from "./Label";
import { AnimatedHeading } from "./AnimatedHeading";
import { cn } from "@/lib/utils";

/**
 * How every section opens: a § marker on the left, optional meta on the right,
 * and an optional display heading beneath. Defined once so the marker→heading
 * and header→body rhythm is identical in every section.
 */
export function SectionHeader({
  marker,
  meta,
  children,
  align = "left",
  rule = false,
  className,
}: {
  marker: string;
  /** Right-hand meta label, e.g. a year span or location. */
  meta?: React.ReactNode;
  /** The display heading. Omit for sections that are just a labelled ledger. */
  children?: React.ReactNode;
  align?: "left" | "right";
  /** Draw the hairline beneath the header. */
  rule?: boolean;
  className?: string;
}) {
  return (
    <header className={cn(rule && "border-b border-line pb-group", className)}>
      <div className="flex items-baseline justify-between gap-group">
        <Label marker>{marker}</Label>
        {meta && <Label>{meta}</Label>}
      </div>

      {children && (
        <AnimatedHeading
          as="h2"
          className={cn(
            "serif mt-tight text-h2",
            align === "right" ? "ml-auto max-w-[16ch] text-right" : "max-w-[20ch]",
          )}
        >
          {children}
        </AnimatedHeading>
      )}
    </header>
  );
}
