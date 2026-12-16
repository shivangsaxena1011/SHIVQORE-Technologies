export const siteConfig = {
  name: "SHIVQORE Technologies",
  shortName: "SHIVQORE",
  parentEcosystem: "Youth Forge",
  tagline: "Securing Tomorrow. Engineering Intelligence.",
  eyebrow: "INDEPENDENT TECHNOLOGY & RESEARCH STUDIO",
  description:
    "An independent technology and research studio under Youth Forge helping organizations strengthen their digital security and engineer customized AI-powered systems around real requirements.",
  url: "https://shivqore.example",
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Cybersecurity", href: "/cybersecurity" },
    { label: "AI Research", href: "/ai-research" },
    { label: "Our Approach", href: "/approach" },
    { label: "Insights", href: "/insights" },
    { label: "About", href: "/about" },
  ],
  footerLinks: {
    cybersecurity: [
      { label: "Website Security Audits", href: "/cybersecurity#website-security-audits" },
      { label: "Configuration Reviews", href: "/cybersecurity#security-configuration-reviews" },
      { label: "Vulnerability Assessments", href: "/cybersecurity#authorized-vulnerability-assessments" },
      { label: "Backup & Recovery", href: "/cybersecurity#backup-and-recovery" },
      { label: "Access Control Reviews", href: "/cybersecurity#access-control-reviews" },
    ],
    aiResearch: [
      { label: "Document Intelligence", href: "/ai-research#document-intelligence" },
      { label: "Business Knowledge Search", href: "/ai-research#business-knowledge-search" },
      { label: "AI Research Assistants", href: "/ai-research#ai-research-assistants" },
      { label: "Data Classification", href: "/ai-research#data-classification" },
      { label: "Custom AI Prototypes", href: "/ai-research#custom-ai-prototypes" },
    ],
    company: [
      { label: "Our Approach", href: "/approach" },
      { label: "Research & Insights", href: "/insights" },
      { label: "About Studio", href: "/about" },
      { label: "Discuss a Project", href: "/contact" },
    ],
    legal: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms & Conditions", href: "/terms" },
    ],
  },
} as const;
