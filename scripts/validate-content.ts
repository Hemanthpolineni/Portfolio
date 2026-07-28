/**
 * Build-time content validation. Runs the domain schemas over the content data.
 * Wired as `prebuild` so malformed content fails the build — invalid data never ships.
 * Run manually with: npm run validate:content
 */
import { z } from "zod";
import {
  certificationsSchema,
  educationSchema,
  experienceSchema,
  profileSchema,
  projectsSchema,
  skillGroupsSchema,
} from "@/content/schemas";
import { profile } from "@/content/data/profile";
import { projects } from "@/content/data/projects";
import { experience } from "@/content/data/experience";
import { education } from "@/content/data/education";
import { certifications } from "@/content/data/certifications";
import { skillGroups } from "@/content/data/skills";

type Check = { name: string; schema: z.ZodTypeAny; data: unknown };

const checks: Check[] = [
  { name: "profile", schema: profileSchema, data: profile },
  { name: "projects", schema: projectsSchema, data: projects },
  { name: "experience", schema: experienceSchema, data: experience },
  { name: "education", schema: educationSchema, data: education },
  { name: "certifications", schema: certificationsSchema, data: certifications },
  { name: "skillGroups", schema: skillGroupsSchema, data: skillGroups },
];

let failed = false;
for (const { name, schema, data } of checks) {
  const result = schema.safeParse(data);
  if (result.success) {
    console.log(`✓ ${name}`);
  } else {
    failed = true;
    console.error(`✗ ${name}`);
    for (const issue of result.error.issues) {
      console.error(`   • ${issue.path.join(".")}: ${issue.message}`);
    }
  }
}

if (failed) {
  console.error("\nContent validation failed.");
  process.exit(1);
}
console.log("\nAll content valid.");
