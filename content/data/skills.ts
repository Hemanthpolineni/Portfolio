import type { SkillGroup } from "@/types";

// Source: LinkedIn top skills + tech stack named in the summary/experience.
export const skillGroups: SkillGroup[] = [
  {
    title: "Backend & APIs",
    items: ["Python", "FastAPI", "REST API Design", "PostgreSQL", "SQL", "Query Optimization"],
  },
  {
    title: "Cloud",
    items: ["AWS", "Amazon S3", "EC2", "AWS Lambda", "Serverless"],
  },
  {
    title: "Data & Analytics",
    items: ["pandas", "Power BI", "EDA", "Statistical Data Analysis", "ANOVA", "Machine Learning"],
  },
  {
    title: "Web",
    items: ["JavaScript", "React.js", "Next.js"],
  },
];

// Flat list for the hero marquee.
export const marqueeSkills: string[] = [
  "Python",
  "FastAPI",
  "PostgreSQL",
  "SQL",
  "AWS",
  "Amazon S3",
  "Lambda",
  "pandas",
  "Power BI",
  "Machine Learning",
  "Next.js",
  "React",
];
