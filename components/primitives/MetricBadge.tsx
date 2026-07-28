import type { Metric } from "@/types";
import { cn } from "@/lib/utils";

/** Compact metric chip: big value + muted label. */
export function MetricBadge({ metric, className }: { metric: Metric; className?: string }) {
  return (
    <span className={cn("inline-flex items-baseline gap-2", className)}>
      <span className="font-mono text-lg tracking-tight tabular-nums">{metric.value}</span>
      <span className="text-sm text-muted">{metric.label}</span>
    </span>
  );
}
