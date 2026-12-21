import { Section } from "@/components/primitives/Section";
import { Label } from "@/components/primitives/Label";
import { getSkillGroups } from "@/content/registry";

export function SkillsDetail() {
  return (
    <Section id="skills">
      <h2 className="pb-4"><Label marker>Engineering capabilities</Label></h2>
      <ol className="grid grid-cols-2 gap-x-5 border-b border-line md:grid-cols-3 md:gap-x-10">
        {getSkillGroups().map(({ title, items }, index) => (
          <li key={title} className="border-t border-line py-5 md:py-7">
            <Label>{String(index + 1).padStart(2, "0")}</Label>
            <h3 className="serif mt-2 text-[clamp(1.35rem,2.45vw,2.6rem)] leading-[1.1] text-balance">{title}</h3>
            <p className="mt-3 max-w-[34ch] text-sm leading-relaxed text-muted lg:text-base">{items.join(" · ")}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
