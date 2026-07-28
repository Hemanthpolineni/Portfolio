import { Section } from "@/components/primitives/Section";
import { SectionHeader } from "@/components/primitives/SectionHeader";
import { ProjectRow } from "./ProjectRow";
import { getFeaturedProjects } from "@/content/registry";

/** Spelled-out counts read better than digits in the display line. */
const COUNT_WORDS = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight"];

export function Work() {
  const projects = getFeaturedProjects();
  const years = projects.map((p) => p.year).filter(Boolean) as string[];
  const span =
    years.length > 0
      ? `${years.reduce((a, b) => (a < b ? a : b))} — ${years.reduce((a, b) => (a > b ? a : b))}`
      : undefined;

  return (
    <Section id="work">
      <SectionHeader marker="Selected Work" meta={span} rule>
        {COUNT_WORDS[projects.length] ?? projects.length} systems,{" "}
        <span className="serif-italic">built end-to-end.</span>
      </SectionHeader>

      <div>
        {projects.map((p) => (
          <ProjectRow key={p.slug} project={p} />
        ))}
      </div>
    </Section>
  );
}
