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
        An engineer, <span className="serif-italic">in his own words.</span>
      </SectionHeader>

      <EditorialRow label="About" className="mt-group">
        {lead && <RevealText className="text-h3">{lead}</RevealText>}
        {rest.map((text, i) => (
          <RevealText key={i} className="mt-group text-lead text-muted">
            {text}
          </RevealText>
        ))}
      </EditorialRow>
    </Section>
  );
}
