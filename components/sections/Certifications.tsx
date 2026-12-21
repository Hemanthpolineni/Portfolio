import { Section } from "@/components/primitives/Section";
import { Label } from "@/components/primitives/Label";
import { getCertifications } from "@/content/registry";

export function Certifications() {
  return (
    <Section id="certifications">
      <h2 className="pb-4"><Label marker>Certifications</Label></h2>
      <ul className="grid gap-x-10 border-b border-line md:grid-cols-2">
        {getCertifications().map(({ name, issuer }) => (
          <li key={name} className="border-t border-line py-4">
            <p className="serif text-2xl leading-tight lg:text-3xl">{name}</p>
            <p className="mt-1 text-sm text-muted">{issuer}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
