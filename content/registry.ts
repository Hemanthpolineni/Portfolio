// Content-access boundary. UI/sections import selectors from HERE ONLY —
// never the raw data files. This is the single seam to swap for a CMS later.
// Kept dependency-free (no zod) so it stays client-safe and lean.
import type {
  Certification,
  EducationItem,
  ExperienceItem,
  Profile,
  Project,
  SkillGroup,
} from "@/types";

import { profile } from "./data/profile";
import { projects } from "./data/projects";
import { experience } from "./data/experience";
import { education } from "./data/education";
import { certifications } from "./data/certifications";
import { skillGroups, marqueeSkills } from "./data/skills";

export const getProfile = (): Profile => profile;

export const getProjects = (): Project[] => projects;
export const getFeaturedProjects = (): Project[] => projects.filter((p) => p.featured);
export const getProjectBySlug = (slug: string): Project | undefined =>
  projects.find((p) => p.slug === slug);
export const getProjectSlugs = (): string[] => projects.map((p) => p.slug);

export const getAdjacentProject = (slug: string): Project | undefined => {
  const i = projects.findIndex((p) => p.slug === slug);
  if (i === -1) return undefined;
  return projects[(i + 1) % projects.length];
};

export const getExperience = (): ExperienceItem[] => experience;
export const getEducation = (): EducationItem[] => education;
export const getCertifications = (): Certification[] => certifications;
export const getSkillGroups = (): SkillGroup[] => skillGroups;
export const getMarqueeSkills = (): string[] => marqueeSkills;
