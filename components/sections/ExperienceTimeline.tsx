import { Section } from "@/components/primitives/Section";
import { Label } from "@/components/primitives/Label";
import { EditorialRow } from "@/components/primitives/EditorialRow";
import { getEducation, getExperience } from "@/content/registry";

/** A ledger row: title in roman, the institution beneath it in italic. */
function LedgerRow({
  title,
  subtitle,
  period,
  note,
}: {
  title: string;
  subtitle: string;
  period: string;
  note?: string;
}) {
  return (
    <div className="grid gap-tight border-b border-line py-group md:grid-cols-[2fr_1fr_auto] md:items-baseline md:gap-group">
      <div>
        <div className="serif text-h3">{title}</div>
        <div className="serif-italic mt-tight text-lead text-muted">{subtitle}</div>
      </div>
      <Label>{period}</Label>
      {note && <Label className="md:text-right">{note}</Label>}
    </div>
  );
}

export function ExperienceTimeline() {
  const items = getExperience();
  const education = getEducation();
  const current = items.filter((i) => i.current);
  const previous = items.filter((i) => !i.current);

  return (
    <Section id="experience">
      <EditorialRow label="Trajectory">
        {current.length > 0 && (
          <>
            <Label className="flex items-center gap-2">
              <span aria-hidden className="pulse-dot size-1.5 rounded-full bg-fg" />
              Currently
            </Label>
            <div className="mt-tight border-t border-line">
              {current.map((it, i) => (
                <LedgerRow
                  key={`${it.company}-${i}`}
                  title={it.role}
                  subtitle={it.company}
                  period={it.period}
                  note="Present"
                />
              ))}
            </div>
          </>
        )}

        {previous.length > 0 && (
          <>
            <Label className="mt-block block">Previously</Label>
            <div className="mt-tight border-t border-line">
              {previous.map((it, i) => (
                <LedgerRow
                  key={`${it.company}-${i}`}
                  title={it.role}
                  subtitle={it.company}
                  period={it.period}
                />
              ))}
            </div>
          </>
        )}

        <Label className="mt-block block">Education</Label>
        <div className="mt-tight border-t border-line">
          {education.map((e) => (
            <LedgerRow
              key={`${e.institution}-${e.degree}`}
              title={e.institution}
              subtitle={e.field ? `${e.degree}, ${e.field}` : e.degree}
              period={e.period}
              note={e.note}
            />
          ))}
        </div>
      </EditorialRow>
    </Section>
  );
}
