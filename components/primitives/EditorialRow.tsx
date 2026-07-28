import { Label } from "./Label";
import { cn } from "@/lib/utils";

/**
 * The recurring editorial split: a mono label in the narrow left column, the
 * content in the wider right one. Defined once so every section shares the
 * same column rhythm.
 */
export function EditorialRow({
  label,
  children,
  className,
  aside,
}: {
  /** String renders as a Label; pass a node for anything richer. */
  label: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  /** Extra content under the label, e.g. a standfirst note. */
  aside?: React.ReactNode;
}) {
  return (
    <div className={cn("grid gap-group md:grid-cols-[0.7fr_1.3fr]", className)}>
      <div>
        {typeof label === "string" ? <Label>{label}</Label> : label}
        {aside}
      </div>
      <div>{children}</div>
    </div>
  );
}
