import { Section } from "@/components/primitives/Section";
import { Label } from "@/components/primitives/Label";
import { EditorialRow } from "@/components/primitives/EditorialRow";
import { getCertifications } from "@/content/registry";

export function Certifications() {
  const certs = getCertifications();

  return (
    <Section id="certifications">
      <EditorialRow label="Certifications">
        <ul className="grid gap-x-group gap-y-group sm:grid-cols-2 lg:grid-cols-3">
          {certs.map((c, i) => (
            <li key={c.name} className="border-t border-fg pt-tight">
              <Label>{String(i + 1).padStart(2, "0")}</Label>
              <p className="serif mt-tight text-h3 leading-snug">{c.name}</p>
              {c.issuer && (
                <p className="mt-tight text-body text-muted">
                  {c.issuer}
                  {c.year ? ` · ${c.year}` : ""}
                </p>
              )}
            </li>
          ))}
        </ul>
      </EditorialRow>
    </Section>
  );
}
