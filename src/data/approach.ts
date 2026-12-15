export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  detail: string;
  outputs: string[];
}

export const methodologySteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    summary: "Understand the organization and its requirements.",
    detail:
      "Every engagement begins with a focused conversation. We listen to your operational context, constraints, security sensitivities, and what success actually looks like for your team.",
    outputs: ["Requirement brief", "Stakeholder alignment notes", "Initial constraint map"],
  },
  {
    number: "02",
    title: "Analyze",
    summary: "Evaluate the existing environment and identify priorities.",
    detail:
      "We inspect relevant systems, workflows, sample data, or digital surfaces to separate real technical bottlenecks from surface-level symptoms and verify feasibility.",
    outputs: ["Environment & feasibility review", "Risk & priority matrix", "Scope boundaries"],
  },
  {
    number: "03",
    title: "Architect",
    summary: "Prepare a technical approach and project scope.",
    detail:
      "Before any engineering begins, we prepare a clear proposal detailing the architecture, deliverables, timeline, and pricing. Work starts only after mutual agreement.",
    outputs: ["Technical architecture proposal", "Defined deliverables", "Agreed timeline & terms"],
  },
  {
    number: "04",
    title: "Engineer",
    summary: "Develop the agreed solution.",
    detail:
      "We execute the agreed scope in transparent milestones—whether conducting an authorized security review or engineering a custom AI prototype—with regular check-ins.",
    outputs: ["Milestone demonstrations", "Clean documentation", "Security & quality checks"],
  },
  {
    number: "05",
    title: "Deliver",
    summary: "Validate, demonstrate, hand over, and provide optional support.",
    detail:
      "We validate outputs against the agreed scope, conduct a structured handover with your team, and outline optional ongoing advisory or maintenance if required.",
    outputs: ["Final validation walkthrough", "Source & runbook handover", "Optional support plan"],
  },
];

export interface WhyWorkItem {
  id: string;
  title: string;
  description: string;
  tag: string;
}

export const whyWorkWithUs: WhyWorkItem[] = [
  {
    id: "requirement-first",
    title: "Requirement-First Approach",
    description:
      "We never force pre-packaged software onto unique problems. Every recommendation starts from your actual operational constraints and goals.",
    tag: "PRINCIPLE 01",
  },
  {
    id: "tailored-engineering",
    title: "Tailored Engineering",
    description:
      "From focused security configuration reviews to custom AI prototypes, our work is architected specifically for your environment and team.",
    tag: "PRINCIPLE 02",
  },
  {
    id: "responsible-security",
    title: "Responsible Security",
    description:
      "All security assessments are strictly authorized and documented. All AI systems are designed around data privacy, grounding, and human oversight.",
    tag: "PRINCIPLE 03",
  },
  {
    id: "transparent-engagement",
    title: "Transparent Engagement",
    description:
      "Clear proposals, mutually agreed scope, realistic feasibility assessments, and honest communication at every stage—no hidden subscriptions or hype.",
    tag: "PRINCIPLE 04",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const approachFaqs: FaqItem[] = [
  {
    question: "Are you a SaaS platform or a client-service studio?",
    answer:
      "We are a dedicated client-service technology and research studio under the Youth Forge ecosystem. We do not sell off-the-shelf software subscriptions; every engagement is tailored to your organization's specific requirements.",
  },
  {
    question: "How does a typical engagement start?",
    answer:
      "It starts with a discovery conversation where we understand your goals, systems, and constraints. From there, we analyze feasibility and prepare a written proposal covering scope, timeline, and pricing. Development or assessment begins only after you approve the proposal.",
  },
  {
    question: "Do you perform unauthorized penetration testing or automated scanning?",
    answer:
      "No. Every cybersecurity review or vulnerability assessment we conduct requires explicit written authorization, clearly defined scope boundaries, and agreed testing windows.",
  },
  {
    question: "Can we start with a small prototype before committing to a full AI system?",
    answer:
      "Yes. In fact, we often recommend a scoped feasibility prototype first. It lets your team evaluate accuracy, latency, and workflow fit on real sample data before committing to broader engineering.",
  },
  {
    question: "How do you handle sensitive data during AI or security engagements?",
    answer:
      "We design engagements around data minimization and strict access boundaries. Where sample data is needed, we work within mutually agreed confidentiality terms and prefer private or controlled deployment architectures.",
  },
  {
    question: "What happens after a project is delivered?",
    answer:
      "We provide a structured walkthrough, documentation, and clean handover to your internal team. If you need ongoing advisory, periodic reviews, or iterative enhancements, support is agreed separately based on your needs.",
  },
];
