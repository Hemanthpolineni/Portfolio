import { ChevronDown } from "lucide-react";
import { Section } from "@/components/primitives/Section";
import { Label } from "@/components/primitives/Label";
import { getEducation, getExperience } from "@/content/registry";

export function ExperienceTimeline() {
  const [mba, degree] = getEducation();
  const [current, internship] = getExperience();
  const [start, end] = degree.period.match(/\d{4}/g) ?? [];
  const milestones = [
    { date: start, title: degree.degree, detail: degree.institution },
    { date: end, title: "Graduated", detail: degree.note },
    { date: internship.period.match(/\d{4}/)?.[0], title: "Internship", detail: internship.company.split(" ")[0], job: internship },
    { date: current.period.split("—").at(-1)?.trim(), title: current.role, detail: current.company.split(" ")[0], job: current },
  ];

  return (
    <Section id="experience">
      <h2 className="border-b border-line pb-4"><Label marker>Trajectory</Label></h2>
      <ol className="grid py-7 md:grid-cols-4 md:py-10">
        {milestones.map(({ date, title, detail, job }) => (
          <li key={title} className="relative last:[&>div]:bg-transparent pl-7 pb-5 last:pb-0 md:p-0">
            <Label>{date}</Label>
            <div aria-hidden className="absolute left-0 top-1.5 h-full w-px bg-fg/35 md:relative md:top-0 md:my-5 md:h-px md:w-full">
              <span className={`absolute left-0 top-0 size-3 -translate-x-1/2 rounded-full border border-fg md:-translate-y-1/2 ${job?.current ? "bg-fg" : "bg-bg"}`} />
            </div>
            <h3 className="serif text-[clamp(1.5rem,2.4vw,2.5rem)] leading-tight">{title}</h3>
            {job ? (
              <details className="group mt-1 pr-3">
                <summary className="flex min-h-10 w-fit cursor-pointer list-none items-center gap-2 text-muted hover:text-fg">
                  {detail}<span className="sr-only"> {job.role} details</span>
                  <ChevronDown aria-hidden="true" size={16} className="motion-safe:transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm">{job.role} · {job.period}</p>
                {job.bullets?.map(line => <p key={line} className="mt-2 text-sm text-muted">{line}</p>)}
              </details>
            ) : <p className="mt-1 text-muted">{detail}</p>}
          </li>
        ))}
      </ol>
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-y border-line py-4">
        <p className="serif text-2xl"><i>Currently pursuing</i> {mba.degree} · {mba.field}</p>
        <Label>{mba.institution}</Label>
      </div>
    </Section>
  );
}
