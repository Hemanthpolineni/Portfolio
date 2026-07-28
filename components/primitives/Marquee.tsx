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
  const doubled = [...items, ...items];
  return (
    <div className={cn("marquee", className)} data-reverse={reverse} aria-hidden="true">
      <div
        className="marquee-track"
        style={{ "--marquee-duration": `${duration}s` } as React.CSSProperties}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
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
  );
}
