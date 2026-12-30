import { SOLUTIONS } from "./solutions";

/** The pages in the menu, shared by the menu (SiteNav) and the footer. */

export interface NavLink {
  href: string;
  label: string;
  description: string;
}

/** The page a menu opens with: what it is about, and where to start. */
export interface NavFeature {
  href: string;
  title: string;
  text: string;
}

export interface NavSection {
  label: string;
  items: NavLink[];
}

export interface NavGroup {
  label: string;
  /** Pages in the order the panel shows them. Flattened from sections where there are several. */
  items: NavLink[];
  sections: NavSection[];
  feature?: NavFeature;
}

/** Kept for the footer, which lists standalone links beside Company. None at present. */
export interface TopLevelLink {
  href: string;
  label: string;
}

const group = (label: string, sections: NavSection[], feature?: NavFeature): NavGroup => ({
  label,
  sections,
  feature,
  // The footer lists every page in a menu, the feature's page first.
  items: [...(feature ? [{ href: feature.href, label: feature.title, description: feature.text }] : []), ...sections.flatMap((s) => s.items)],
});

export const navGroups: NavGroup[] = [
  group("Certification", [
    { label: "The standard", items: [
      { href: "/standard", label: "The standard", description: "All 44 requirements, published in full" },
      { href: "/aware", label: "AIC Aware", description: "Free self-assessment against the standard" },
      { href: "/governance-hub#declaration", label: "Algorithmic Rights", description: "The Declaration of Algorithmic Rights" },
    ] },
    { label: "Check a certificate", items: [
      { href: "/registry", label: "Public register", description: "Organisations certified against the standard" },
      { href: "/verify", label: "Verify a certificate", description: "Confirm a certificate in seconds" },
      { href: "/disclosures", label: "Governance and disclosures", description: "Impartiality, methodology, appeals" },
    ] },
  ], {
    href: "/certification",
    title: "How certification works",
    text: "The five Divisions, what an assessment covers, and who decides.",
  }),
  group("Platform", [
    { label: "Keep the record", items: [
      { href: "/platform/ai-register", label: "AI register", description: "Every system, what it decides, and who answers for it" },
      { href: "/platform/decision-log", label: "Decision log", description: "Decisions, human review and every override" },
      { href: "/platform/risk-management", label: "AI risk management", description: "Risks scored, owned and tied to the evidence" },
      { href: "/platform/supplier-ai-review", label: "Supplier AI review", description: "The AI inside the software you buy" },
    ] },
    { label: "Show it", items: [
      { href: "/platform/evidence-packs", label: "Evidence packs", description: "Sealed records for boards, assessors and insurers" },
      { href: "/platform/trust-page", label: "Trust page", description: "A public page for your customers, live from your record" },
      { href: "/platform/questionnaires", label: "Questionnaires", description: "Answer buyers and insurers from your record" },
    ] },
    { label: "Connect", items: [
      { href: "/integrations", label: "Integrations", description: "The systems AIC reads, read-only" },
      { href: "/platform/api-and-mcp", label: "Read API and MCP", description: "For your own dashboards and AI assistants" },
      { href: "/intake", label: "Founding cohort", description: "Join the first ten organisations" },
    ] },
  ], {
    href: "/platform",
    title: "Platform overview",
    text: "Your AI estate, kept on the record: who is accountable, and the evidence behind it.",
  }),
  group("Solutions", [
    { label: "By industry", items: [
      ...SOLUTIONS.map((x) => ({ href: `/solutions/${x.slug}`, label: x.name, description: x.short })),
    ] },
    { label: "Training", items: [
      { href: "/workshops", label: "Workshops", description: "Industry sessions on AI governance frameworks" },
      { href: "/solutions", label: "All industries", description: "Where AI decides, and the rules that apply" },
    ] },
  ]),
  group("Resources", [
    { label: "News and guides", items: [
      { href: "/news", label: "All news", description: "Policy updates and analysis, newest first" },
      { href: "/policy", label: "Policy updates", description: "Regulatory developments, with their sources" },
      { href: "/articles", label: "Analysis", description: "What the developments mean for accountable AI" },
      { href: "/guides", label: "Guides", description: "POPIA section 71, King V, the EU AI Act and more" },
      { href: "/glossary", label: "Glossary", description: "AI governance terms, defined plainly" },
    ] },
    { label: "Regulation", items: [
      { href: "/regulatory-map", label: "Regulatory map", description: "AI regulation by country, and how AIC applies" },
      { href: "/frameworks", label: "Frameworks", description: "AI mapped onto your industry's safety frameworks" },
    ] },
  ]),
  group("Company", [
    { label: "Company", items: [
      { href: "/about", label: "About AIC", description: "Who we are and why AIC exists" },
      { href: "/insurers", label: "For insurers", description: "A verifiable signal of AI accountability" },
      { href: "/partners", label: "Partner programme", description: "Advisers, technology companies, insurers and brokers" },
      { href: "/trust", label: "Trust centre", description: "Security, privacy, independence and accreditation" },
      { href: "/contact", label: "Contact", description: "Talk to AIC" },
    ] },
  ]),
];

export const topLevelLinks: TopLevelLink[] = [];

export const CTA = { href: "/contact?topic=platform", label: "Book a walk-through" };
