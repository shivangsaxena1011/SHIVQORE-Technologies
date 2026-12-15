export interface ServiceDetail {
  id: string;
  title: string;
  shortSummary: string;
  whatItCovers: string[];
  whyItMatters: string;
  potentialDeliverables: string[];
  iconName: string;
}

export const cybersecurityServices: ServiceDetail[] = [
  {
    id: "website-security-audits",
    title: "Website Security Audits",
    shortSummary:
      "Structured review of web application headers, TLS posture, authentication flows, and client-side exposure.",
    whatItCovers: [
      "HTTP security headers, CSP, CORS, and cookie attribute inspection",
      "TLS/HTTPS configuration and exposed public endpoint hygiene",
      "Authentication, session handling, and form input validation review",
      "Third-party script and dependency surface evaluation",
    ],
    whyItMatters:
      "Public-facing web applications are often the primary entry point for automated attacks and data exposure. Identifying misconfigurations early reduces avoidable risk.",
    potentialDeliverables: [
      "Prioritized findings report with severity context",
      "Header and configuration hardening checklist",
      "Walkthrough session with your engineering or web team",
    ],
    iconName: "GlobeLock",
  },
  {
    id: "security-configuration-reviews",
    title: "Security Configuration Reviews",
    shortSummary:
      "Baseline evaluation of cloud, hosting, DNS, and application environment settings against sound security practices.",
    whatItCovers: [
      "Cloud storage, bucket permissions, and environment variable hygiene",
      "DNS records (SPF, DKIM, DMARC) and domain security posture",
      "Server, reverse-proxy, and container configuration baselines",
      "Logging, audit trail, and alerting readiness review",
    ],
    whyItMatters:
      "Many security incidents stem from default or overly permissive configurations rather than exotic exploits. Clean baselines prevent silent exposure.",
    potentialDeliverables: [
      "Environment configuration gap matrix",
      "Recommended baseline templates and remediation steps",
      "Post-remediation verification checklist",
    ],
    iconName: "SlidersHorizontal",
  },
  {
    id: "authorized-vulnerability-assessments",
    title: "Authorized Vulnerability Assessments",
    shortSummary:
      "Scoped, permission-based identification of known software weaknesses and architectural risk areas.",
    whatItCovers: [
      "Explicitly authorized assessment of agreed systems and IP/domain scope",
      "Dependency, framework, and known CVE exposure analysis",
      "Input handling, access boundary, and business-logic review",
      "Clear separation between confirmed observations and architectural recommendations",
    ],
    whyItMatters:
      "Understanding where weaknesses exist allows organizations to allocate engineering effort toward the highest-impact fixes before deployment or scaling.",
    potentialDeliverables: [
      "Scoped vulnerability assessment summary",
      "Reproducible observation notes for internal engineers",
      "Remediation roadmap organized by effort and impact",
    ],
    iconName: "ShieldAlert",
  },
  {
    id: "backup-and-recovery",
    title: "Backup & Recovery",
    shortSummary:
      "Practical resilience planning to ensure critical data and systems can be restored reliably after disruption.",
    whatItCovers: [
      "Inventory of critical databases, documents, and configuration assets",
      "Evaluation of backup frequency, isolation, and encryption practices",
      "Recovery Time Objective (RTO) and Recovery Point Objective (RPO) alignment",
      "Restoration verification drills and runbook documentation",
    ],
    whyItMatters:
      "Backups that have never been tested under realistic conditions often fail when needed most. Structured recovery planning protects operational continuity.",
    potentialDeliverables: [
      "Backup architecture and gap assessment",
      "Step-by-step incident recovery runbook",
      "Verification test log and improvement recommendations",
    ],
    iconName: "DatabaseBackup",
  },
  {
    id: "access-control-reviews",
    title: "Access Control Reviews",
    shortSummary:
      "Evaluation of identity, role permissions, MFA enforcement, and least-privilege boundaries across tools.",
    whatItCovers: [
      "Role-Based Access Control (RBAC) and privilege-escalation path review",
      "Multi-factor authentication (MFA) and SSO policy inspection",
      "API key, service account, and secrets lifecycle hygiene",
      "Onboarding and offboarding access-revocation workflows",
    ],
    whyItMatters:
      "Over-privileged accounts and orphaned credentials amplify the blast radius of any single compromised login.",
    potentialDeliverables: [
      "Privilege and permission audit matrix",
      "Least-privilege role restructuring plan",
      "Access governance and offboarding checklist",
    ],
    iconName: "KeyRound",
  },
  {
    id: "security-awareness",
    title: "Security Awareness",
    shortSummary:
      "Focused workshops and practical guidance tailored to how your team actually works day to day.",
    whatItCovers: [
      "Phishing, social engineering, and credential-hygiene fundamentals",
      "Secure handling of sensitive client documents and AI tools",
      "Developer-focused secure coding and secrets-management habits",
      "Lightweight internal reporting protocols for suspected incidents",
    ],
    whyItMatters:
      "Technical controls are strongest when paired with informed people who recognize risky patterns early and know how to respond.",
    potentialDeliverables: [
      "Custom team workshop session (remote or structured deck)",
      "Role-specific security quick-reference guides",
      "Internal security hygiene playbook",
    ],
    iconName: "Users",
  },
];

export const aiResearchServices: ServiceDetail[] = [
  {
    id: "document-intelligence",
    title: "Document Intelligence",
    shortSummary:
      "Structured extraction, parsing, and organization of complex PDFs, reports, forms, and operational records.",
    whatItCovers: [
      "Layout-aware parsing of multi-format PDFs, tables, and scanned documents",
      "Schema-guided extraction into structured JSON or spreadsheet formats",
      "Source-citation linking so reviewers can trace every extracted field",
      "Validation rules and confidence thresholds for human-in-the-loop review",
    ],
    whyItMatters:
      "Teams spend hours manually re-keying data from documents. Reliable extraction with clear source traceability accelerates workflows without sacrificing accuracy.",
    potentialDeliverables: [
      "Document processing prototype tailored to your sample corpus",
      "Structured output schema and validation pipeline",
      "Evaluation report on accuracy and edge cases",
    ],
    iconName: "FileSearch",
  },
  {
    id: "business-knowledge-search",
    title: "Business Knowledge Search",
    shortSummary:
      "Private semantic retrieval systems that help teams locate verified answers across internal documentation.",
    whatItCovers: [
      "Chunking, indexing, and metadata design for internal knowledge bases",
      "Hybrid keyword + semantic search with permission-aware filtering",
      "Grounded response synthesis with direct document citations",
      "Evaluation benchmarks against real internal questions",
    ],
    whyItMatters:
      "Institutional knowledge is often trapped across wikis, drives, and folders. Grounded search surfaces relevant context in seconds while respecting access boundaries.",
    potentialDeliverables: [
      "Retrieval architecture specification",
      "Working knowledge-search prototype on agreed sample data",
      "Relevance and grounding evaluation summary",
    ],
    iconName: "SearchCode",
  },
  {
    id: "ai-research-assistants",
    title: "AI Research Assistants",
    shortSummary:
      "Focused analytical assistants designed to synthesize domain literature, technical specs, or policy corpora.",
    whatItCovers: [
      "Domain-specific prompt and retrieval workflows with strict citation rules",
      "Multi-document comparison, summarization, and gap identification",
      "Guardrails to prevent unsupported extrapolation",
      "Clean, reviewable interfaces built for analysts and researchers",
    ],
    whyItMatters:
      "Research-heavy teams need tools that accelerate synthesis while keeping human judgment and source verification at the center.",
    potentialDeliverables: [
      "Custom research assistant prototype",
      "Prompt, retrieval, and citation architecture documentation",
      "Reviewer workflow and handoff guide",
    ],
    iconName: "Bot",
  },
  {
    id: "data-classification",
    title: "Data Classification",
    shortSummary:
      "Automated tagging, routing, and taxonomy mapping for incoming tickets, records, and unstructured text.",
    whatItCovers: [
      "Custom taxonomy design aligned to your operational categories",
      "Multi-label classification and priority routing pipelines",
      "Fallback handling for ambiguous or low-confidence items",
      "Auditability and ongoing taxonomy refinement",
    ],
    whyItMatters:
      "Consistent categorization reduces manual triage bottlenecks and creates clean structured data for downstream reporting.",
    potentialDeliverables: [
      "Taxonomy definition and labeling rubric",
      "Classification pipeline prototype and test metrics",
      "Integration specification for existing workflows",
    ],
    iconName: "Tags",
  },
  {
    id: "custom-ai-prototypes",
    title: "Custom AI Prototypes",
    shortSummary:
      "Rapid, feasibility-first engineering of proof-of-concept systems to validate AI ideas before full investment.",
    whatItCovers: [
      "Technical feasibility analysis and model/architecture selection",
      "Focused prototype built around real organizational sample data",
      "Latency, cost, privacy, and failure-mode assessment",
      "Clear recommendation on production readiness or alternative paths",
    ],
    whyItMatters:
      "Before committing to large engineering builds, organizations benefit from testing whether an AI approach genuinely solves the problem reliably.",
    potentialDeliverables: [
      "Interactive proof-of-concept application",
      "Feasibility, cost, and risk evaluation brief",
      "Phase-2 production engineering blueprint",
    ],
    iconName: "Cpu",
  },
  {
    id: "workflow-automation",
    title: "Workflow Automation",
    shortSummary:
      "Thoughtful integration of intelligent processing steps into existing operational pipelines with human oversight.",
    whatItCovers: [
      "Mapping repetitive multi-step operational bottlenecks",
      "Deterministic + AI-assisted orchestration with explicit checkpoints",
      "Error handling, logging, and human approval gates",
      "Clean API and system boundary design",
    ],
    whyItMatters:
      "Automation works best when it is predictable, observable, and designed around human accountability rather than blind autonomy.",
    potentialDeliverables: [
      "Workflow architecture and state-transition diagram",
      "Prototype automation module with audit logging",
      "Operational handover and monitoring guide",
    ],
    iconName: "Workflow",
  },
];

export interface ArchitectureStage {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  description: string;
  accent: "blue" | "violet" | "ice";
}

export const illustrativeAiArchitecture: ArchitectureStage[] = [
  {
    id: "business-data",
    step: "01",
    title: "Business Data",
    subtitle: "Controlled Sources",
    description:
      "Scoped internal documents, structured records, knowledge bases, and operational inputs governed by existing access boundaries.",
    accent: "blue",
  },
  {
    id: "processing",
    step: "02",
    title: "Processing",
    subtitle: "Parsing & Normalization",
    description:
      "Format extraction, chunking, metadata tagging, and deterministic sanitization before any model interaction occurs.",
    accent: "ice",
  },
  {
    id: "intelligence-layer",
    step: "03",
    title: "Intelligence Layer",
    subtitle: "Retrieval & Reasoning",
    description:
      "Domain-scoped retrieval, classification, or synthesis constrained by strict grounding rules and structured output schemas.",
    accent: "violet",
  },
  {
    id: "application",
    step: "04",
    title: "Application",
    subtitle: "Operational Interface",
    description:
      "Purpose-built interfaces, search views, or workflow integrations that present results alongside source citations.",
    accent: "blue",
  },
  {
    id: "human-review",
    step: "05",
    title: "Human Review",
    subtitle: "Accountable Oversight",
    description:
      "Explicit verification checkpoints where domain experts validate outputs, resolve edge cases, and approve final actions.",
    accent: "violet",
  },
];
