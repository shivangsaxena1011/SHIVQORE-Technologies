export interface ConceptDemo {
  id: string;
  badge: "Concept Demonstration";
  domain: "AI Research" | "Cybersecurity";
  title: string;
  summary: string;
  architectureFocus: string[];
  targetHref: string;
}

export const conceptDemonstrations: ConceptDemo[] = [
  {
    id: "enterprise-document-intelligence",
    badge: "Concept Demonstration",
    domain: "AI Research",
    title: "Enterprise Document Intelligence",
    summary:
      "An illustrative pipeline showing how multi-page technical and operational PDFs can be parsed into validated, citation-linked structured records for rapid human review.",
    architectureFocus: [
      "Layout-aware extraction",
      "Schema validation",
      "Source-page traceability",
    ],
    targetHref: "/ai-research#document-intelligence",
  },
  {
    id: "digital-security-assessment",
    badge: "Concept Demonstration",
    domain: "Cybersecurity",
    title: "Digital Security Assessment",
    summary:
      "A structured methodology blueprint illustrating how web headers, DNS posture, access boundaries, and configuration baselines are evaluated in an authorized review.",
    architectureFocus: [
      "Configuration hygiene",
      "Access boundary mapping",
      "Prioritized remediation",
    ],
    targetHref: "/cybersecurity#website-security-audits",
  },
  {
    id: "business-knowledge-assistant",
    badge: "Concept Demonstration",
    domain: "AI Research",
    title: "Business Knowledge Assistant",
    summary:
      "A conceptual private retrieval architecture demonstrating how internal SOPs, policy handbooks, and engineering notes can be queried with grounded citations.",
    architectureFocus: [
      "Hybrid semantic retrieval",
      "Permission-scoped indexing",
      "Grounded synthesis",
    ],
    targetHref: "/ai-research#business-knowledge-search",
  },
  {
    id: "intelligent-data-classification",
    badge: "Concept Demonstration",
    domain: "AI Research",
    title: "Intelligent Data Classification",
    summary:
      "An illustrative triage architecture showing how unstructured inbound requests can be tagged against custom organizational taxonomies with confidence routing.",
    architectureFocus: [
      "Custom taxonomy mapping",
      "Confidence thresholds",
      "Human-in-the-loop fallback",
    ],
    targetHref: "/ai-research#data-classification",
  },
];
