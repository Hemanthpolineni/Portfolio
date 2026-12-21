import { Section } from "@/components/primitives/Section";
import { SectionHeader } from "@/components/primitives/SectionHeader";
import { EditorialRow } from "@/components/primitives/EditorialRow";
import { RevealText } from "@/components/primitives/RevealText";
import { getProfile } from "@/content/registry";

export function About() {
  const { bio, location } = getProfile();
  const [lead, ...rest] = bio;

  return (
    <Section id="about">
      <SectionHeader marker="Profile" meta={location} align="right">
        About <span className="serif-italic">me.</span>
      </SectionHeader>

      <EditorialRow label="About" className="mt-group">
        {lead && <RevealText className="text-h3">{lead}</RevealText>}
        {rest.map((text, i) => (
          <RevealText key={i} className="mt-3 text-lead text-muted">
            {text}
          </RevealText>
        ))}
      </EditorialRow>
    </Section>
  );
}
