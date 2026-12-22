import { projectJsonLd, serializeJsonLd } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { AnimatedHeading } from "@/components/primitives/AnimatedHeading";
import { Label } from "@/components/primitives/Label";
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
  const url = `/work/${slug}`;
  return { title: project.title, description: project.summary, alternates: { canonical: url },
    openGraph: { title: project.title, description: project.summary, url } };
}

export default async function CaseStudy({ params }: Params) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  const next = getAdjacentProject(slug);
  const facts = [["Role", project.role], ["Domain", project.category], ["Project", project.scope]];
  const sections = [
    ["Overview", project.overview],
    ["My contribution", project.contribution],
    ["Technology", project.stack.join(" · ")],
    ["Outcome", project.outcome],
  ];

  return (
    <article className="container-x pb-16 pt-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(projectJsonLd(project)) }}
      />
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between border-b border-line pb-5">
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Native anchors replace existing URL fragments. */}
          <a href="/#work" className="label-mono inline-flex items-center gap-2 hover:underline">
            <ArrowLeft size={16} /> Back to work
          </a>
          <Label>{project.index} / {String(getProjectSlugs().length).padStart(2, "0")}</Label>
        </div>
        <header className="py-10 md:py-14">
          <Label marker>{project.category}</Label>
          <AnimatedHeading as="h1" immediate className="serif mt-4 max-w-[22ch] text-h1 text-balance [overflow-wrap:anywhere]">
            {project.title}
          </AnimatedHeading>
          <p className="mt-6 max-w-2xl text-lead text-muted">{project.summary}</p>
          {project.links?.map(link => (
            <a key={link.href} href={link.href} className="mt-4 inline-flex min-h-11 items-center underline underline-offset-4">{link.label} <ArrowUpRight aria-hidden className="inline size-[1em] shrink-0" /></a>
          ))}
        </header>
        <dl className="grid gap-4 border-y border-line py-6 sm:grid-cols-3">
          {facts.map(([label, value]) => (
            <div key={label} className="flex items-baseline justify-between sm:block">
              <dt className="label-mono">{label}</dt>
              <dd className="serif text-2xl sm:mt-2">{value}</dd>
            </div>
          ))}
        </dl>
        {project.workflow && (
          <figure className="mt-8">
            <figcaption className="label-mono">Example workflow</figcaption>
            <ol className="mt-4 flex flex-col gap-2 md:flex-row">
              {project.workflow.map((step, index) => (
                <li key={step} className="flex flex-1 flex-col items-center gap-2 md:flex-row">
                  {index > 0 && <span aria-hidden className="rotate-90 text-muted md:rotate-0">→</span>}
                  <span className="flex w-full items-center justify-center self-stretch rounded-xl border border-line p-4 text-center text-sm">{step}</span>
                </li>
              ))}
            </ol>
          </figure>
        )}
        <div className="divide-y divide-line py-5">
          {sections.map(([label, text], index) => (
            <section key={label} className="grid gap-3 py-7 md:grid-cols-[1fr_2fr]">
              <h2 className="serif flex items-baseline gap-4 text-3xl">
                <span className="label-mono">0{index + 1} /</span>{label}
              </h2>
              <p className="max-w-prose text-lead">{text}</p>
            </section>
          ))}
        </div>
        {next && (
          <Link href={`/work/${next.slug}`} className="group flex items-center justify-between gap-4 border-t border-line pt-8">
            <div>
              <Label>Next project</Label>
              <p className="serif mt-3 text-h3 group-hover:italic">{next.title}</p>
            </div>
            <ArrowUpRight className="shrink-0" />
          </Link>
        )}
      </div>
    </article>
  );
}
