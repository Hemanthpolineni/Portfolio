"use client";
import Link from "next/link";
import type { Project } from "@/types";
import { Label } from "@/components/primitives/Label";
import { Reveal } from "@/components/primitives/Reveal";
import { Emphasized } from "@/components/primitives/Emphasized";
import { useCursor } from "@/components/providers/CursorProvider";
import { useIsDesktop } from "@/hooks/useMediaQuery";

/** Authoring placeholders ({{ … }}) never reach the page. */
const isPlaceholder = (s: string) => /^\s*\{\{[\s\S]*\}\}\s*$/.test(s);

/**
 * One editorial work entry. Every entry uses the same arrangement: prose and
 * meta in the wider left column, notes in the narrower right one.
 */
export function ProjectRow({ project }: { project: Project }) {
  const isDesktop = useIsDesktop();
  const cursor = useCursor();

  const notes = (project.description ?? []).filter((d) => !isPlaceholder(d));
  const scope = project.scope ?? project.role;

  return (
    <article className="border-b border-line py-block last:border-b-0">
      <div className="flex items-baseline justify-between gap-group">
        <span className="flex items-baseline gap-group">
          <span className="serif-italic text-h3 text-muted">{project.index}</span>
          <Label>{project.category}</Label>
        </span>
        {project.year && <Label>{project.year}</Label>}
      </div>

      <Reveal as="h3" variant="mask" className="mt-tight max-w-[20ch] text-h2">
        <Link
          href={`/work/${project.slug}`}
          onMouseEnter={isDesktop ? () => cursor?.set("view", "View") : undefined}
          onMouseLeave={isDesktop ? () => cursor?.reset() : undefined}
          className="serif transition-opacity duration-500 hover:opacity-60"
        >
          <Emphasized text={project.title} fragment={project.titleEmphasis} />
        </Link>
      </Reveal>

      <div className="mt-group grid gap-group lg:grid-cols-[5fr_4fr]">
        <div className="flex flex-col gap-group">
          <p className="text-lead text-muted">{project.summary}</p>

          {scope && (
            <div>
              <Label>Scope</Label>
              <p className="mt-tight text-body">{scope}</p>
            </div>
          )}

          <div>
            <Label>Stack</Label>
            <ul className="mt-tight flex flex-wrap gap-x-group">
              {project.stack.map((s) => (
                <li key={s} className="serif-italic text-h3 leading-snug">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {notes.length > 0 && (
          <ul className="flex flex-col gap-group">
            {notes.map((n, i) => (
              <li
                key={i}
                className="flex gap-tight border-t border-line pt-tight text-body text-muted"
              >
                <span className="label-mono shrink-0">{String(i + 1).padStart(2, "0")}</span>
                <span>{n}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
