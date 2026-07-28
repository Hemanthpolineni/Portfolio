// Shared domain types — the core the whole app depends on.
// No framework imports here (keeps the domain layer portable).

export type Theme = "light" | "dark";

export interface Social {
  label: string;
  href: string;
  handle?: string;
}

export interface Profile {
  name: string;
  /** Short role, e.g. "Associate Software Engineer". */
  role: string;
  /** Full LinkedIn-style headline. */
  headline: string;
  /** One punchy hook line for the hero. */
  tagline: string;
  /** Exact substring of `tagline` to set in serif italic. */
  taglineEmphasis?: string;
  location: string;
  availability?: string;
  email: string;
  socials: Social[];
  /** Bio paragraphs, in order. */
  bio: string[];
  portfolioUrl?: string;
}

export interface Metric {
  label: string;
  value: string;
  /** Drives accent/positive styling only. */
  positive?: boolean;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  /** URL-safe unique id. */
  slug: string;
  /** Two-digit display index, e.g. "01". */
  index: string;
  title: string;
  category: string;
  year?: string;
  role?: string;
  /** What the work covered, e.g. "Event-driven pipeline · AWS". Falls back to `role`. */
  scope?: string;
  /** Exact substring of `title` to set in serif italic. */
  titleEmphasis?: string;
  /** One-line outcome / hook. */
  summary: string;
  /** Optional longer body for the case-study page. */
  description?: string[];
  stack: string[];
  metrics?: Metric[];
  links?: ProjectLink[];
  /** Path under /public. Falls back to a generated gradient when absent. */
  cover?: string;
  featured?: boolean;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  bullets?: string[];
  current?: boolean;
}

export interface EducationItem {
  institution: string;
  degree: string;
  field?: string;
  period: string;
  note?: string;
}

export interface Certification {
  name: string;
  issuer?: string;
  year?: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}
