import { z } from "zod";

// Domain invariants as schemas. Imported only by server-side validation
// (the validate-content script) so zod never ships to the client bundle.

const socialSchema = z.object({
  label: z.string().min(1),
  href: z.string().min(1),
  handle: z.string().optional(),
});

export const profileSchema = z.object({
  name: z.string().min(1),
  role: z.string().min(1),
  headline: z.string().min(1),
  tagline: z.string().min(1),
  taglineEmphasis: z.string().optional(),
  location: z.string().min(1),
  availability: z.string().optional(),
  email: z.string().regex(/.+@.+\..+/, "must be a valid email"),
  bio: z.array(z.string().min(1)).min(1),
  socials: z.array(socialSchema).min(1),
  portfolioUrl: z.string().optional(),
});

const metricSchema = z.object({
  label: z.string().min(1),
  value: z.string().min(1),
  positive: z.boolean().optional(),
});

export const projectSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/, "slug must be url-safe (a-z 0-9 -)"),
  index: z.string().regex(/^\d{2}$/, "index must be two digits"),
  title: z.string().min(1),
  category: z.string().min(1),
  year: z.string().optional(),
  role: z.string().optional(),
  scope: z.string().optional(),
  titleEmphasis: z.string().optional(),
  summary: z.string().min(1),
  overview: z.string().min(1),
  contribution: z.string().min(1),
  outcome: z.string().min(1),
  stack: z.array(z.string().min(1)).min(1),
  metrics: z.array(metricSchema).optional(),
  workflow: z.array(z.string().min(1)).min(2).optional(),
  links: z.array(z.object({ label: z.string().min(1), href: z.string().min(1) })).optional(),
  featured: z.boolean().optional(),
});

export const projectsSchema = z.array(projectSchema).superRefine((arr, ctx) => {
  const slugs = new Set<string>();
  const indices = new Set<string>();
  arr.forEach((p, i) => {
    if (slugs.has(p.slug)) ctx.addIssue({ code: "custom", message: `duplicate slug: ${p.slug}`, path: [i, "slug"] });
    if (indices.has(p.index)) ctx.addIssue({ code: "custom", message: `duplicate index: ${p.index}`, path: [i, "index"] });
    slugs.add(p.slug);
    indices.add(p.index);
  });
});

export const experienceSchema = z.array(
  z.object({
    company: z.string().min(1),
    role: z.string().min(1),
    period: z.string().min(1),
    location: z.string().min(1),
    bullets: z.array(z.string().min(1)).optional(),
    current: z.boolean().optional(),
  }),
);

export const educationSchema = z.array(
  z.object({
    institution: z.string().min(1),
    degree: z.string().min(1),
    field: z.string().optional(),
    period: z.string().min(1),
    note: z.string().optional(),
  }),
);

export const certificationsSchema = z.array(
  z.object({
    name: z.string().min(1),
    issuer: z.string().optional(),
    year: z.string().optional(),
  }),
);

export const skillGroupsSchema = z
  .array(z.object({ title: z.string().min(1), items: z.array(z.string().min(1)).min(1) }))
  .min(1);
