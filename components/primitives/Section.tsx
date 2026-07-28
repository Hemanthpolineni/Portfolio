import { cn } from "@/lib/utils";

interface Props extends React.HTMLAttributes<HTMLElement> {
  as?: React.ElementType;
  /** Removes the max-width shell for full-bleed sections. */
  bleed?: boolean;
}

/** Consistent section: horizontal container padding + vertical rhythm + centered shell. */
export function Section({ as, className, children, bleed, ...props }: Props) {
  const Comp = (as ?? "section") as React.ElementType;
  return (
    <Comp className={cn("container-x section-y", className)} {...props}>
      <div className={cn(!bleed && "mx-auto w-full max-w-384")}>{children}</div>
    </Comp>
  );
}
