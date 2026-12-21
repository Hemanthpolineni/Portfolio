import type { Certification } from "@/types";

// Source: LinkedIn certifications. Issuers are inherent to each cert name.
// TODO(you): add `year` for each if you'd like them displayed.
export const certifications: Certification[] = [
  { name: "Microsoft Certified: Azure Databricks Data Engineer Associate (DP-750)", issuer: "Microsoft" },
  { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services" },
  { name: "Microsoft Certified: Azure AI Fundamentals", issuer: "Microsoft" },
  { name: "Claude Code in Action", issuer: "Anthropic" },
];
