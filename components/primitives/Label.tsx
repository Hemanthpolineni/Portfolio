import { cn } from "@/lib/utils";

/**
 * Mono uppercase kicker used above section headings and beside meta values.
 * `marker` prefixes the editorial section sign (§ Profile, § Contact, …).
 */
export function Label({
  children,
  className,
  marker = false,
}: {
  children: React.ReactNode;
  className?: string;
  marker?: boolean;
}) {
  return (
    <span className={cn("label-mono", className)}>
      {marker && (
        <span aria-hidden className="mr-2">
          §
        </span>
      )}
      {children}
    </span>
  );
}
