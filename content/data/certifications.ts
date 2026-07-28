import type { Certification } from "@/types";

// Source: LinkedIn certifications. Issuers are inherent to each cert name.
// TODO(you): add `year` for each if you'd like them displayed.
export const certifications: Certification[] = [
  { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services" },
  { name: "SAS Statistical Business Analyst", issuer: "SAS" },
  { name: "Microsoft Certified: Azure AI Fundamentals", issuer: "Microsoft" },
  { name: "Claude Code in Action", issuer: "Anthropic" },
];
