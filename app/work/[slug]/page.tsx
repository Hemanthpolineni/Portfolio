import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { AnimatedHeading } from "@/components/primitives/AnimatedHeading";
import { ImageReveal } from "@/components/primitives/ImageReveal";
import { Label } from "@/components/primitives/Label";
import { MetricBadge } from "@/components/primitives/MetricBadge";
import {
  getAdjacentProject,
  getProjectBySlug,
  getProjectSlugs,
} from "@/content/registry";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return { title: project.title, description: project.summary };
}

export default async function CaseStudy({ params }: Params) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  const next = getAdjacentProject(slug);

  return (
    <article className="container-x pb-24 pt-32">
      <div className="mx-auto w-full max-w-384">
        <Link
          href="/#work"
          className="label-mono inline-flex items-center gap-2 transition-colors hover:text-fg"
        >
          <ArrowLeft size={14} /> Back to work
        </Link>

        <div className="label-mono mt-10 flex flex-wrap items-center gap-x-4 gap-y-1">
          <span>{project.index}</span>
          <span aria-hidden>/</span>
          <span>{project.category}</span>
          {project.year && (
            <>
              <span aria-hidden>/</span>
              <span>{project.year}</span>
            </>
          )}
        </div>

        <AnimatedHeading as="h1" immediate className="serif mt-group text-h1">
          {project.title}
        </AnimatedHeading>

        <p className="mt-group max-w-2xl text-lead text-muted">{project.summary}</p>

        {project.metrics && project.metrics.length > 0 && (
          <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
            {project.metrics.map((m) => (
              <MetricBadge key={m.label} metric={m} />
            ))}
          </div>
        )}

        <div className="mt-16 grid gap-12 md:grid-cols-[1.3fr_0.7fr]">
          <ImageReveal
            alt={`${project.title} cover`}
            src={project.cover}
            index={project.index}
            priority
            className="aspect-[4/3] w-full"
            sizes="(max-width: 768px) 100vw, 60vw"
          />

          <aside className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <Label>Stack</Label>
              <ul className="flex flex-wrap gap-2 pt-2">
                {project.stack.map((s) => (
                  <li
                    key={s}
                    className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            {project.role && (
              <div className="flex flex-col gap-2">
                <Label>Role</Label>
                <span className="pt-1 text-lg">{project.role}</span>
              </div>
            )}

            {project.links && project.links.length > 0 && (
              <div className="flex flex-col gap-2">
                <Label>Links</Label>
                <ul className="flex flex-col gap-1 pt-1">
                  {project.links.map((l) => (
                    <li key={l.href}>
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-lg transition-colors hover:text-muted"
                      >
                        {l.label} <ArrowUpRight size={16} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>

        {project.description && project.description.length > 0 && (
          <div className="mt-16 grid gap-12 md:grid-cols-[0.7fr_1.3fr]">
            <Label>Overview</Label>
            <div className="flex max-w-2xl flex-col gap-6">
              {project.description.map((p, i) => (
                <p key={i} className="text-lead text-fg">
                  {p}
                </p>
              ))}
            </div>
          </div>
        )}

        {next && (
          <Link
            href={`/work/${next.slug}`}
            className="group mt-24 flex items-center justify-between border-t border-line pt-8"
          >
            <div className="flex flex-col gap-2">
              <Label>Next project</Label>
              <span className="serif text-h3 transition-transform duration-500 group-hover:translate-x-3">
                {next.title}
              </span>
            </div>
            <ArrowUpRight
              size={24}
              className="text-muted transition-all duration-300 group-hover:rotate-45 group-hover:text-fg"
            />
          </Link>
        )}
      </div>
    </article>
  );
}
