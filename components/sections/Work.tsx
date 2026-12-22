import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Section } from "@/components/primitives/Section";
import { SectionHeader } from "@/components/primitives/SectionHeader";
import { ProjectRow } from "./ProjectRow";
import { getProjects, getFeaturedProjects } from "@/content/registry";

export function Work() {
  const other = getProjects().filter(p => !p.featured);
  return (
    <Section id="work">
      <SectionHeader marker="Selected work" rule>
        Systems I’ve <span className="serif-italic">helped build.</span>
      </SectionHeader>
      {getFeaturedProjects().map(p => <ProjectRow key={p.slug} project={p} />)}
      {["More at NCompas", "Independent projects"].map((label, i) => (
        <div key={label} className="mt-10">
          <SectionHeader marker={label} rule />
          {other.filter(p => (p.scope === "Independent") === Boolean(i)).map(p => (
            <Link prefetch={false} key={p.slug} href={`/work/${p.slug}`} className="group flex items-baseline gap-5 border-b border-line py-4">
              <span className="label-mono">{p.index}</span>
              <h3 className="serif text-h3 group-hover:italic">{p.title}</h3>
              <span className="label-mono ml-auto hidden md:block">{p.category}</span>
              <span className="ml-auto md:ml-0"><ArrowUpRight aria-hidden className="inline size-[1em] shrink-0" /></span>
            </Link>
          ))}
        </div>
      ))}
    </Section>
  );
}
