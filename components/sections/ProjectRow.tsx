import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { Project } from "@/types";
import { Label } from "@/components/primitives/Label";

export function ProjectRow({ project }: { project: Project }) {
  return (
    <article className="border-b border-line">
      <Link prefetch={false}
        href={`/work/${project.slug}`}
        className="group grid items-center gap-5 py-7 md:grid-cols-[1fr_1fr_auto] md:gap-10 md:py-9"
      >
        <div>
          <Label>{project.index} / {project.category}</Label>
          <h3 className="serif mt-2 text-[clamp(2rem,3.4vw,3.75rem)] leading-[1.04] text-balance">{project.title}</h3>
        </div>
        <div>
          <p className="text-base leading-relaxed lg:text-lg">{project.summary}</p>
          <p className="mt-2 text-sm text-muted">{project.stack.slice(0, 3).join(" · ")}</p>
        </div>
        <span className="label-mono whitespace-nowrap group-hover:underline underline-offset-4">View project <ArrowUpRight aria-hidden className="inline size-[1em] shrink-0" /></span>
      </Link>
    </article>
  );
}
