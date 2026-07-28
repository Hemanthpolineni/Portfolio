import type { Project } from "@/types";

// Source: projects named in the LinkedIn summary.
// TODO(you): expand `description`, add `links` (repo/live), `year`, `metrics`,
// and `cover` images (drop files in /public/images and set the path).
// Everything below is factual to the PDF — nothing about outcomes is invented.
export const projects: Project[] = [
  {
    slug: "serverless-video-streaming",
    index: "01",
    title: "Serverless Video Streaming",
    category: "Cloud",
    role: "Solo build",
    summary:
      "A serverless video-streaming pipeline on AWS — S3 for storage, EC2 for compute, and Lambda for event-driven processing.",
    description: [
      "Designed a cloud-native streaming pipeline using AWS primitives: S3 for object storage, EC2 for compute, and Lambda for event-driven processing.",
      "{{ EXPAND: architecture decisions, what you learned, results }}",
    ],
    stack: ["AWS", "Amazon S3", "EC2", "AWS Lambda", "Serverless"],
    // metrics: [{ label: "…", value: "…", positive: true }], // {{ add if you have any }}
    // links: [{ label: "Repository", href: "{{ url }}" }],
    cover: "/aws.png",
    featured: true,
  },
  {
    slug: "autism-prediction",
    index: "02",
    title: "Autism Prediction",
    category: "Machine Learning",
    role: "Solo build",
    summary:
      "A machine-learning project focused on early autism prediction from tabular screening data.",
    description: [
      "Built and evaluated a classification model for autism prediction using Python and pandas.",
      "{{ EXPAND: dataset, features, model, accuracy/metrics }}",
    ],
    stack: ["Python", "pandas", "Machine Learning"],
    cover: "/autism.png",
    featured: true,
  },
  {
    slug: "loan-risk-analysis",
    index: "03",
    title: "Loan Risk Analysis",
    category: "Data & BI",
    role: "Solo build",
    summary:
      "Exploratory data analysis and business-intelligence dashboards assessing loan default risk.",
    description: [
      "Performed EDA on lending data and surfaced risk drivers through Power BI dashboards.",
      "{{ EXPAND: dataset, key findings, dashboard highlights }}",
    ],
    stack: ["Python", "pandas", "Power BI", "EDA"],
    cover: "/loan.png",
    featured: true,
  },
  {
    slug: "billing-system",
    index: "04",
    title: "Billing System",
    category: "Full-Stack",
    role: "Full-stack build",
    summary:
      "A production billing system built at NCompas — invoicing, usage tracking, and payment workflows.",
    description: [
      "{{ EXPAND: what the billing system does, your role, the architecture, and outcomes }}",
    ],
    stack: ["FastAPI", "PostgreSQL", "Next.js", "React"],
    cover: "/billing.png",
    featured: true,
  },
];
