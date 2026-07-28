import { Section } from "@/components/primitives/Section";
import { Label } from "@/components/primitives/Label";
import { EditorialRow } from "@/components/primitives/EditorialRow";
import { getSkillGroups } from "@/content/registry";

const NOTE = "The vocabulary I think in, day to day — not a checklist.";

export function SkillsDetail() {
  const groups = getSkillGroups();

  return (
    <Section id="skills">
      <EditorialRow
        label={<Label>Engineering Capabilities</Label>}
        aside={<p className="serif-italic mt-tight max-w-[28ch] text-h3 text-muted">{NOTE}</p>}
      >
        <div className="border-t border-line">
          {groups.map((g, i) => (
            <div key={g.title} className="border-b border-line py-group">
              <Label>#{String(i + 1).padStart(2, "0")}</Label>
              <div className="mt-tight grid gap-tight md:grid-cols-[1fr_1.4fr] md:items-baseline md:gap-group">
                <h3 className="serif text-h3">{g.title}</h3>
                <p className="serif-italic text-lead text-muted">{g.items.join(" · ")}</p>
              </div>
            </div>
          ))}
        </div>
      </EditorialRow>
    </Section>
  );
}
