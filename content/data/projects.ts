import type { Project } from "@/types";

export const projects: Project[] = [
  {
    "slug": "organizational-intelligence-layer",
    "index": "01",
    "workflow": ["Eight data sources", "PySpark and Databricks SQL", "Shared entity model", "Explore with Genie"],
    "title": "Organizational Intelligence Layer (OIL)",
    "category": "Data engineering",
    "stack": [
      "Azure Databricks",
      "PySpark",
      "Delta Lake",
      "Unity Catalog",
      "Databricks SQL",
      "Databricks Genie"
    ],
    "summary": "I transformed records from eight enterprise sources and helped map them to a shared data model in Azure Databricks.",
    "role": "Contributor",
    "featured": true,
    "metrics": [
      {
        "label": "Enterprise sources integrated",
        "value": "8"
      }
    ],
    "overview": "The team needed a common way to describe business entities and their relationships across eight data sources.",
    "contribution": "I connected the sources, transformed records using PySpark and Databricks SQL, and helped map relationships between entities. I also used Databricks Genie to explore the data in natural language.",
    "outcome": "The team built a shared ontology across all eight sources, with Delta Lake for storage and Unity Catalog for governance.",
    "scope": "Enterprise"
  },
  {
    "slug": "ai-voice-agents",
    "index": "02",
    "workflow": ["Caller describes a request", "Agent collects details", "Caller corrects an answer", "Agent updates the request"],
    "title": "AI Voice Agents",
    "category": "Conversational AI",
    "stack": [
      "OpenAI",
      "LiveKit",
      "Twilio",
      "Azure OpenAI",
      "ElevenLabs",
      "Deepgram"
    ],
    "summary": "I worked on conversational logic for phone agents that handle requests across multiple turns.",
    "role": "Contributor",
    "featured": true,
    "overview": "Callers can give information over several turns or correct an earlier answer. A voice agent needs to keep track of which parts of the request have changed.",
    "contribution": "I used OpenAI and Azure OpenAI for the conversational logic. For example, if a caller changes a quantity from five to eight, the agent needs to keep the other details and replace only the quantity. Our team also used LiveKit, Twilio, ElevenLabs and Deepgram for real-time voice interactions.",
    "outcome": "The team built phone agents for specific business workflows, allowing callers to describe requests in their own words.",
    "scope": "Enterprise"
  },
  {
    "slug": "ai-agents-mcp",
    "index": "03",
    "workflow": ["Customer request", "Discover MCP tool inputs", "Submit structured call", "Return result to agent"],
    "title": "AI Agents & MCP Integrations",
    "category": "Applied AI",
    "stack": [
      "MCP",
      "AI agents",
      "API integrations"
    ],
    "summary": "I integrated business tools with AI agents through MCP and contributed to agents that prepare customer quotes.",
    "role": "Contributor",
    "featured": true,
    "overview": "A customer can describe a quote request conversationally. Business tools often need the same information as a set of structured fields.",
    "contribution": "I connected agents to external tools through the Model Context Protocol (MCP). The protocol lets the client discover tool inputs, submit a structured call and return the result to the agent.",
    "outcome": "The integrations let agents call business tools during a conversation. I also worked on agents that assist with preparing quotations.",
    "scope": "Enterprise"
  },
  {
    "slug": "quotation-management",
    "index": "04",
    "title": "Quotation Management",
    "category": "Enterprise integration",
    "stack": [
      "Microsoft SharePoint",
      "Workflow automation"
    ],
    "summary": "Our team built an end-to-end workflow for creating quotations and saving them in Microsoft SharePoint.",
    "role": "Contributor",
    "featured": false,
    "overview": "The team needed to keep completed quotations available for colleagues after the quote creation step.",
    "contribution": "I helped build the workflow from creating a quote to saving the completed document in Microsoft SharePoint.",
    "outcome": "The finished workflow stores quotes in a shared location where the team can retrieve them later.",
    "scope": "Enterprise"
  },
  {
    "slug": "billing-system",
    "index": "05",
    "title": "Billing Management System",
    "category": "Full stack",
    "stack": [
      "FastAPI",
      "PostgreSQL",
      "Next.js",
      "React"
    ],
    "summary": "I contributed to a production billing application covering usage tracking, invoicing and payments.",
    "role": "Contributor",
    "featured": false,
    "overview": "Billing brings three questions together. What did the customer use, what did we invoice, and what has been paid?",
    "contribution": "I worked across the Next.js and React interface and the FastAPI backend. PostgreSQL stored the billing records.",
    "outcome": "The production application supports usage tracking, invoicing and payment workflows.",
    "scope": "Enterprise"
  },
  {
    "slug": "serverless-video-streaming",
    "index": "06",
    "title": "Serverless Media Orchestration",
    "category": "Cloud engineering",
    "stack": [
      "AWS Lambda",
      "Amazon S3",
      "CloudFront",
      "IAM",
      "React"
    ],
    "summary": "I built a media application that separates file storage, event-driven processing and delivery on AWS.",
    "role": "Solo developer",
    "featured": false,
    "overview": "I wanted to separate where media files live from how the application processes and delivers them.",
    "contribution": "I stored files in Amazon S3, used Lambda for event-driven processing and configured CloudFront to deliver media to the React frontend. IAM controlled access to AWS resources.",
    "outcome": "I deployed a media application with separate paths for processing uploaded files and serving content to viewers.",
    "scope": "Independent"
  },
  {
    "slug": "loan-risk-analysis",
    "index": "07",
    "links": [{ "label": "View on GitHub", "href": "https://github.com/Hemanthpolineni/Loan-Risk-Analysis" }],
    "title": "Loan Risk Analysis",
    "category": "Data analytics",
    "stack": [
      "Python",
      "pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "Power BI"
    ],
    "summary": "I analyzed more than 50,000 loan records to explore how borrower characteristics relate to default risk.",
    "role": "Solo developer",
    "featured": false,
    "overview": "I explored how default rates differed across borrower groups in a dataset of more than 50,000 loans.",
    "contribution": "I cleaned missing and inconsistent values with pandas and examined patterns using Matplotlib and Seaborn before building an interactive Power BI dashboard.",
    "outcome": "The dashboard presents at least eight visualizations for comparing borrower groups. The patterns show associations and cannot establish the cause of an individual default.",
    "scope": "Independent"
  },
  {
    "slug": "autism-prediction",
    "index": "08",
    "links": [{ "label": "View on GitHub", "href": "https://github.com/Hemanthpolineni/Autism-Prediction" }],
    "title": "Autism Screening Prediction",
    "category": "Machine learning",
    "stack": [
      "Python",
      "pandas",
      "NumPy",
      "Decision trees"
    ],
    "summary": "I trained a decision tree to explore patterns in tabular autism screening data.",
    "role": "Solo developer",
    "featured": false,
    "overview": "I explored whether a decision tree could classify tabular screening records without relying on information that revealed the target.",
    "contribution": "I cleaned the data, encoded categorical features and removed sources of target leakage before tuning and evaluating the classifier.",
    "outcome": "The project produced an interpretable classification model for screening data. It was an academic exercise with no clinical diagnostic role.",
    "scope": "Independent"
  }
];
