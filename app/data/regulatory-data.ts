// AI Integrity Certification — Regulatory Map dataset
//
// Coverage rule: only jurisdictions with a real, publicly identifiable AI-specific
// (or AI-relevant automated-decision-making) regulatory reference point are listed
// here. Everything else on the map is intentionally left uncovered rather than
// filled in with a guess — see the "not yet mapped" state in RegulatoryMap.tsx.
//
// This is a general orientation guide, not legal advice. Status descriptions are
// deliberately high-level (enacted / in force / proposed / voluntary / none
// identified) rather than citing specific articles or clauses we have not verified
// against the primary text. Review date should be bumped whenever this file is
// revisited, and is surfaced on the page itself per the claims-register discipline
// applied to the rest of the site.

/**
 * The oldest verification date across every entry.
 *
 * This is what the page states publicly, because it is the only claim that is
 * true of the whole dataset: "every jurisdiction here has been checked since
 * this date". Displaying the NEWEST date would let one recently-reviewed row
 * vouch for twenty-seven that had not been looked at in months, which is
 * exactly the kind of quiet overclaim this site exists to avoid making.
 */
export function oldestVerification(): string {
  return Object.values(regulatoryData)
    .map((c) => c.verifiedAt)
    .sort()[0];
}

/** The name as it reads in a sentence: "the United States", but "Japan". */
export function inSentence(name: string): string {
  return /^(United|Netherlands)/.test(name) ? `the ${name}` : name;
}

/** The most recent check, for a "last activity" line. Never the headline claim. */
export function newestVerification(): string {
  return Object.values(regulatoryData)
    .map((c) => c.verifiedAt)
    .sort()
    .slice(-1)[0];
}

/** Entries not checked since the given ISO date — the review queue. */
export function stalerThan(isoDate: string): CountryRegulation[] {
  return Object.values(regulatoryData).filter((c) => c.verifiedAt < isoDate);
}

export type RegStatus =
  | "In force"
  | "Enacted, phasing in"
  | "Proposed / draft legislation"
  | "Voluntary framework"
  | "Guidance only"
  | "No dedicated AI law identified";

export interface CountryRegulation {
  /** ISO 3166-1 numeric id — matches world-atlas topojson feature.id */
  id: string;
  /**
   * Display name.
   *
   * Stored here rather than read from the topojson, because countries-50m.json
   * contains TWO features with id "036" — Australia and Ashmore and Cartier Is.
   * (an uninhabited external territory). Whichever the lookup reached last won,
   * so the map could label Australia with the name of a sandbar.
   */
  name: string;
  /**
   * URL slug for /regulatory-map/<slug>. Deliberately separate from pdfSlug:
   * the EU member states share one PDF (eu-france.pdf carries the Regulation,
   * not French law) but each needs its own page and its own canonical URL.
   */
  slug: string;
  region:
    | "North America"
    | "Latin America"
    | "Europe"
    | "Africa"
    | "Middle East"
    | "Asia-Pacific";
  framework: string;
  authority: string;
  status: RegStatus;
  summary: string;
  /** File name of the draft compliance-measures PDF, built from this entry by lib/compliance-pdf.ts. */
  pdfSlug: string;
  /**
   * Depth, for the jurisdictions where AIC actually operates and where anyone
   * will check our work. Deliberately absent elsewhere: 28 shallow entries
   * honestly labelled beat 28 padded ones, and a thin entry on a country
   * nobody asks about costs nothing, while a thin entry on the EU costs the
   * reader we most want.
   */
  detail?: JurisdictionDetail;
  /**
   * ISO date this specific entry was last checked. Move it only when an official source was read.
   *
   * Per-entry rather than one date for the whole file, because a single global
   * date lets a stale row hide behind a fresh one: bumping the header after
   * reviewing three jurisdictions would silently re-date the other twenty-five.
   * It also makes partial review possible — check six, bump those six.
   */
  verifiedAt: string;
}

export interface JurisdictionDetail {
  /** What the instrument actually requires, in plain terms. */
  obligations: string[];
  /** Dates that have already bitten, or are about to. */
  keyDates: { date: string; event: string }[];
  /** Who enforces it, and the ceiling. */
  enforcement: string;
  /** The instrument itself, so a reader can check us rather than trust us. */
  sources: { label: string; url: string }[];
  /**
   * AIC's reading of where each obligation meets the AIC standard, index for
   * index with `obligations`. null where there is nothing to map. This is
   * AIC's own analysis, labelled as such wherever it is shown, and never a
   * statement of what the law requires.
   */
  coverage?: (ObligationCoverage | null)[];
}

export interface ObligationCoverage {
  /** Requirement codes in the AIC standard (see requirements-data.ts). */
  codes: string[];
  /** One or two sentences, in plain words. */
  note: string;
}

// One object shared by every EU member state on the map. The obligations are
// the Regulation's, not each country's, and duplicating them seven times would
// mean seven places to get wrong.
const EU_AI_ACT_DETAIL: JurisdictionDetail = {
  obligations: [
    "Article 5 prohibitions are in force: social scoring, untargeted facial-image scraping, emotion inference in workplaces and schools, and certain biometric categorisation and predictive policing.",
    "Article 50 transparency applies: people must be told when they are interacting with an AI system, and synthetic audio, image, video and text must be marked in a machine-readable way.",
    "General-purpose AI model obligations under Articles 51–56 apply to providers, including technical documentation and copyright policy.",
    "High-risk obligations (risk management, data governance, logging, human oversight, conformity assessment) are deferred, not cancelled. Systems being built now will be in scope on the new dates.",
  ],
  coverage: [
    { codes: ["HU-3"], note: "The standard does not test for the prohibited practices themselves. A complete, current inventory of your AI systems is how you would know whether any of them falls into one." },
    { codes: ["TR-2", "TR-3", "TR-4"], note: "Telling people an AI is involved, specifically and before it affects them, is the Truth right. Machine-readable marking of synthetic content is not something the standard tests." },
    { codes: ["EX-7"], note: "These duties fall on model providers. Where you run someone else’s model, the standard asks you to keep the equivalent record of it: purpose, data, limitations and version." },
    { codes: ["HU-4", "HU-5", "HU-8", "EX-3", "CO-5", "EM-6", "EM-10"], note: "Human oversight, logging and data governance are most of what the standard tests: an override that works in production, explanations and corrections kept on record, and bias and proxy testing. Risk management systems sit with ISO/IEC 42001." },
  ],
  keyDates: [
    { date: "2 Feb 2025", event: "Article 5 prohibitions took effect." },
    { date: "2 Aug 2025", event: "General-purpose AI model obligations took effect." },
    { date: "27 Jul 2026", event: "Digital Omnibus on AI entered into force, amending the Act." },
    { date: "2 Aug 2026", event: "Article 50 transparency obligations took effect." },
    { date: "2 Dec 2026", event: "Grace period closed for marking content from systems already on the market, and for the new prohibition covering non-consensual intimate imagery and CSAM generation." },
    { date: "2 Dec 2027", event: "Annex III standalone high-risk obligations apply, deferred from 2 Aug 2026." },
    { date: "2 Aug 2028", event: "Annex I high-risk obligations for regulated products apply, deferred from 2 Aug 2027." },
  ],
  enforcement:
    "The European AI Office, alongside national market surveillance authorities in each member state. The Omnibus gave the AI Office direct investigation and on-site inspection powers, the ability to accept binding commitments, and the power to impose fines.",
  sources: [
    {
      label: "Regulation (EU) 2024/1689: the AI Act",
      url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj",
    },
    {
      label: "Regulation (EU) 2026/1744: Digital Omnibus on AI",
      url: "https://eur-lex.europa.eu/eli/reg/2026/1744/oj",
    },
  ],
};

const SOUTH_AFRICA_DETAIL: JurisdictionDetail = {
  obligations: [
    "A decision producing legal consequences, or affecting someone to a substantial degree, may not be based solely on automated processing. This expressly covers profiling of work performance, creditworthiness, reliability, location, health, personal preferences and conduct.",
    "The prohibition lifts where the decision is made in connection with a contract and either the data subject's request has been met or appropriate safeguards are in place, or where a law provides safeguards.",
    "Where an automated decision is permitted, the data subject must be given an opportunity to make representations about it.",
    "The responsible party must supply sufficient information about the underlying logic of the processing for that response to be meaningful, which is, in practice, an explainability duty.",
  ],
  coverage: [
    { codes: ["HU-4", "HU-5", "HU-7", "HU-8"], note: "This is the core of the standard. A person must be able to intervene, the override has to work in production, and the record has to show it being used at the level you declared." },
    { codes: ["CO-1", "CO-3", "HU-1"], note: "The safeguards that lift the prohibition are ones the standard tests: a correction route that exists and has a stated service level, and a named person accountable for the system." },
    { codes: ["CO-1", "CO-2", "CO-9", "EM-4"], note: "A route the affected person can actually find, a named human who answers it, and a reachable contact point in the decision letter itself." },
    { codes: ["EX-1", "EX-2", "EX-4", "EX-5"], note: "Plain-language explanations, available on request, and the hardest test in the standard: the reason given has to match what actually drove the decision." },
  ],
  keyDates: [
    { date: "1 Jul 2021", event: "POPIA compliance deadline passed; the Act applies in full." },
    { date: "10 Apr 2026", event: "Draft National AI Policy gazetted." },
    { date: "12 Jun 2026", event: "Draft National AI Policy withdrawn in its entirety." },
  ],
  enforcement:
    "The Information Regulator. Administrative fines reach R10 million; serious offences carry up to R10 million and/or 10 years' imprisonment. The Regulator has begun issuing administrative fines in practice rather than only enforcement notices.",
  sources: [
    {
      label: "POPIA section 71: automated decision making",
      url: "https://popia.co.za/section-71-automated-decision-making/",
    },
  ],
};

const UK_DETAIL: JurisdictionDetail = {
  obligations: [
    "No dedicated AI statute and no AI-specific obligations. Existing law applies unchanged: data protection, equality, consumer, financial services and sectoral safety rules all reach AI systems already.",
    "Five non-statutory principles guide regulators: safety and robustness, transparency and explainability, fairness, accountability and governance, and contestability and redress.",
    "Obligations arrive through your sector regulator rather than through an AI law, so the compliance question is which regulator you already answer to.",
  ],
  coverage: [
    { codes: ["HU-3"], note: "With no AI statute, the first question is which of your systems existing law reaches. That starts with a complete inventory." },
    { codes: ["TR-1", "EX-2", "EM-7", "HU-1", "CO-1", "CO-8"], note: "Four of the five principles meet AIC’s rights directly: transparency the Truth and Explanation rights, fairness the disparate-impact test, accountability Human Agency, contestability Correction. Safety and robustness sit with the industry frameworks." },
    null,
  ],
  keyDates: [
    { date: "2023", event: "AI White Paper set out the five cross-sectoral principles, on a non-statutory basis." },
    { date: "4 Jun 2026", event: "An AI Regulation Bill was debated in the House of Lords; the Government's own proposals for the most capable models have not yet been introduced." },
  ],
  enforcement:
    "No single AI regulator. The ICO, FCA, PRA, CMA, Ofcom, MHRA, HSE and NCSC each apply their existing powers and penalties within their own remit.",
  sources: [
    {
      label: "CMS AI Regulation Scanner: United Kingdom",
      url: "https://cms.law/en/int/expert-guides/ai-regulation-scanner/united-kingdom",
    },
  ],
};

const US_DETAIL: JurisdictionDetail = {
  obligations: [
    "No binding federal AI statute. Congress has not preempted state AI law, and previous attempts to do so have failed.",
    "The NIST AI Risk Management Framework is voluntary. It is the de facto national reference and is what most US procurement language points at, but nothing makes it mandatory.",
    "Binding obligations come from states, and the state picture is actively unsettled rather than merely fragmented: the leading example was repealed and rewritten in 2026.",
    "Sector regulators (FTC, EEOC, financial and health regulators) apply existing law to AI, which is where most live enforcement risk actually sits.",
  ],
  coverage: [
    null,
    { codes: ["HU-1", "HU-3", "EX-7"], note: "The RMF’s Govern and Map functions ask for what these requirements test: a named accountable person, a known inventory and a record of each system." },
    { codes: ["TR-2", "TR-3", "EM-3", "EX-3", "CO-5"], note: "Colorado’s replacement law asks for notice before a consequential automated decision, disclosure of adverse outcomes, and records kept. The standard tests the same three things." },
    { codes: ["EM-6", "EM-7"], note: "Disparate-impact testing at the four-fifths threshold is the test employment and lending regulators already apply." },
  ],
  keyDates: [
    { date: "14 May 2026", event: "Colorado repealed its original AI Act (SB 24-205) and replaced it with SB 26-189, dropping mandatory risk-management programmes, impact assessments and the standalone anti-discrimination duty." },
    { date: "1 Jan 2027", event: "Colorado's replacement law takes effect: consumer notice for consequential automated decisions, adverse-outcome disclosure within 30 days, and three-year record retention. The Attorney General's implementing rules were adopted on 19 Nov 2026 and are due to take effect on 14 Jan 2027. The Attorney General has said it will not enforce the new act for its first three months, and a federal court order in xAI v. Weiser also holds back enforcement for now." },
  ],
  enforcement:
    "State attorneys general for state AI statutes; federal sector regulators under existing authority. A federal executive order has directed the Justice Department to challenge state AI laws and threatened federal broadband funding over them, so the preemption question is live and unresolved.",
  sources: [
    {
      label: "NIST AI Risk Management Framework",
      url: "https://www.nist.gov/itl/ai-risk-management-framework",
    },
  ],
};

export const regulatoryData: Record<string, CountryRegulation> = {
  "840": {
    id: "840",
    name: "United States",
    slug: "united-states",
    region: "North America",
    framework: "NIST AI Risk Management Framework",
    authority: "U.S. National Institute of Standards and Technology",
    status: "Voluntary framework",
    summary:
      "No single federal AI law, and no federal preemption of state law. NIST's AI RMF is the voluntary national reference. Binding rules come from individual states, and that layer is unsettled rather than merely patchy: Colorado repealed and rewrote its AI Act in 2026, and a federal executive order now directs litigation against state AI laws.",
    pdfSlug: "united-states",
    detail: US_DETAIL,
    verifiedAt: "2026-12-07",
  },
  "124": {
    id: "124",
    name: "Canada",
    slug: "canada",
    region: "North America",
    framework: "No federal AI-specific bill before Parliament; Bill C-36 (privacy) would regulate automated decisions; non-binding National AI Strategy (\"AI for All\")",
    authority: "Innovation, Science and Economic Development Canada",
    status: "No dedicated AI law identified",
    summary:
      "Canada has no AI statute. Bill C-27, which contained the Artificial Intelligence and Data Act (AIDA), died on the Order Paper when Parliament was prorogued in January 2025 and was not reinstated. Bill C-36, tabled on 15 June 2026, contains the Protecting Privacy and Consumer Data Act, a new private-sector privacy law that would require organisations to be transparent about automated decision-making used for significant decisions about people. It is a privacy bill, not an AI law, and has not been passed. The National Artificial Intelligence Strategy, \"AI for All\" (4 June 2026), is policy, not legislation.",
    pdfSlug: "canada",
    verifiedAt: "2026-12-30",
  },
  "484": {
    id: "484",
    name: "Mexico",
    slug: "mexico",
    region: "North America",
    framework: "General data protection law only",
    authority: "Secretaría Anticorrupción y Buen Gobierno (data protection)",
    status: "No dedicated AI law identified",
    summary:
      "No comprehensive AI statute has been enacted, but a narrow, sector-specific AI provision has: a reform to the Federal Labor Law and Federal Copyright Law requiring consent and compensation for using performing artists' voice or image via AI was published in the Diario Oficial de la Federación on 14 May 2026 (Decree 54, per the Cámara de Diputados' own reform-history record). Data protection oversight remains with the Secretaría Anticorrupción y Buen Gobierno, which took over from INAI (dissolved April 2025). A proposal for a general AI law was presented in the Senate on 10 December 2026 by senators from five parliamentary groups and sent to committee. It has not been voted on, and press reports say Congress would first need a constitutional amendment (Article 73) to have the power to pass it.",
    pdfSlug: "mexico",
    verifiedAt: "2026-12-21",
  },
  "076": {
    id: "076",
    name: "Brazil",
    slug: "brazil",
    region: "Latin America",
    framework: "PL 2338/2023 (AI Legal Framework Bill)",
    authority: "Brazilian Congress / ANPD",
    status: "Proposed / draft legislation",
    summary:
      "A comprehensive, EU-style risk-tiered AI bill (PL 2338/2023) passed the Senate on 10 Dec 2024 and was transmitted to the Chamber of Deputies on 17 Mar 2025, per Congress's own bill tracker. The Chamber referred it to a Special Committee (chaired by Dep. Luísa Canziani, rapporteur Dep. Aguinaldo Ribeiro) to issue an opinion. On 16 Dec 2026 the Chamber approved urgency for the bill by 298 votes to 154, which lets it go straight to the floor, but the vote on the bill itself was put off and is now expected in February 2027, according to press reports. If the Chamber changes the text, it goes back to the Senate. Brazil's data protection authority (ANPD) continues to exercise its existing LGPD automated-decision powers in the meantime.",
    pdfSlug: "brazil",
    verifiedAt: "2026-12-30",
  },
  "250": {
    id: "250",
    name: "France",
    slug: "france",
    region: "Europe",
    framework: "EU Artificial Intelligence Act",
    authority: "European Commission / national authorities (designation not yet complete; the government's plan has the DGCCRF coordinating, with CNIL, Arcom and sector regulators)",
    status: "Enacted, phasing in",
    summary:
      "As an EU member state, France applies the EU AI Act directly. The Act is risk-tiered (unacceptable / high / limited / minimal risk) and its obligations are phasing in on a multi-year timetable from 2024. France's own law naming its supervisory authorities is not finished: AI provisions passed the Senate in February 2026, and a further bill adapting French law to EU law, filed in the Senate on 25 Nov 2026, would let the government name authorities for certain biometric and prohibited uses and set rules for regulatory sandboxes by ordinance. That bill is at first reading.",
    pdfSlug: "eu-france",
    detail: EU_AI_ACT_DETAIL,
    verifiedAt: "2026-12-30",
  },
  "276": {
    id: "276",
    name: "Germany",
    slug: "germany",
    region: "Europe",
    framework: "EU Artificial Intelligence Act",
    authority:
      "European Commission / Bundesnetzagentur (central AI Act market surveillance authority and single point of contact since 29 Jul 2026 under the KI-MIG) and sectoral authorities (e.g. BaFin for finance)",
    status: "Enacted, phasing in",
    summary:
      "Germany applies the EU AI Act directly as an EU member state. Its AI Act Implementation Act (KI-MIG) entered into force 29 Jul 2026, naming the Bundesnetzagentur as the central market surveillance authority and single point of contact, alongside sectoral supervisory bodies (e.g. BaFin for finance).",
    pdfSlug: "eu-germany",
    detail: EU_AI_ACT_DETAIL,
    verifiedAt: "2026-12-30",
  },
  "380": {
    id: "380",
    name: "Italy",
    slug: "italy",
    region: "Europe",
    framework: "EU Artificial Intelligence Act + Italian Law 132/2025 and implementing Legislative Decrees 160/2026 & 179/2026",
    authority:
      "European Commission / Agenzia per la Cybersicurezza Nazionale (ACN) and Agenzia per l'Italia Digitale (AgID), alongside sectoral regulators (Banca d'Italia, CONSOB, IVASS, Garante Privacy)",
    status: "Enacted, phasing in",
    summary:
      "Italy applies the EU AI Act directly as an EU member state, and has also enacted its own national AI law, Law No. 132/2025 (23 Sep 2025). Legislative Decree 179/2026 (in force 23 Oct 2026) names ACN as a market surveillance authority and the single point of contact with the EU, AgID as the notifying authority for conformity assessment bodies, and Banca d'Italia, CONSOB, IVASS and the Garante as market surveillance authorities in their own areas. Legislative Decree 160/2026 (in force 30 Sep 2026) covers police use of AI and civil and criminal liability.",
    pdfSlug: "eu-italy",
    detail: EU_AI_ACT_DETAIL,
    verifiedAt: "2026-12-21",
  },
  "724": {
    id: "724",
    name: "Spain",
    slug: "spain",
    region: "Europe",
    framework:
      "EU Artificial Intelligence Act + draft Organic Law for the proper use and governance of AI (Proyecto de Ley Orgánica, pending in Congress)",
    authority: "European Commission / AESIA (Spain's AI supervisory agency)",
    status: "Enacted, phasing in",
    summary:
      "Spain applies the EU AI Act directly and has stood up AESIA, a dedicated national AI supervisory agency, one of the first EU states to do so. The Council of Ministers also approved a draft national Organic Law on the proper use and governance of AI (26 May 2026), which would put AESIA, a regulatory sandbox and a dedicated sanctions regime on a statutory footing; as of this review the bill remains in committee stage in Congress (referred to the Economy, Trade and Digital Transformation Committee on 8 June 2026), with the government targeting entry into force before the end of 2027.",
    pdfSlug: "eu-spain",
    detail: EU_AI_ACT_DETAIL,
    verifiedAt: "2026-12-30",
  },
  "528": {
    id: "528",
    name: "Netherlands",
    slug: "netherlands",
    region: "Europe",
    framework: "EU Artificial Intelligence Act + draft Dutch implementing act (Uitvoeringswet AI-verordening)",
    authority: "European Commission / proposed: Autoriteit Persoonsgegevens and RDI coordinating, with sector supervisors",
    status: "Enacted, phasing in",
    summary:
      "The Netherlands applies the EU AI Act directly as an EU member state. Its own implementing act is still a draft: the government published it for consultation on 20 Apr 2026. It would create no new AI authority. Existing supervisors would each cover AI in their own sector, with the Autoriteit Persoonsgegevens (data protection) and the RDI (digital infrastructure) coordinating. We found no record of the bill having been submitted to parliament as of this review.",
    pdfSlug: "eu-netherlands",
    detail: EU_AI_ACT_DETAIL,
    verifiedAt: "2026-12-30",
  },
  "616": {
    id: "616",
    name: "Poland",
    slug: "poland",
    region: "Europe",
    framework: "EU Artificial Intelligence Act + Polish Act of 3 July 2026 on AI Systems (Dz.U. 2026 poz. 1003)",
    authority:
      "European Commission / KRiBSI (Komisja Rozwoju i Bezpieczeństwa Sztucznej Inteligencji, the Commission for the Development and Security of Artificial Intelligence)",
    status: "Enacted, phasing in",
    summary:
      "Poland applies the EU AI Act directly as an EU member state, and has also enacted its own national AI law, the Act of 3 July 2026 on AI Systems (Dz.U. 2026 poz. 1003), signed 24 Jul 2026, establishing KRiBSI as the national AI supervisory commission, with powers to handle complaints and order withdrawal of systems threatening life or health. KRiBSI is now operational: the Sejm appointed, and the Senate confirmed (24 September 2026), Pamela Krzypkowska as the Commission's chair, the Commission held its first sitting on 28 October 2026, and its supporting Social Council for AI held its first sitting on 15 December 2026.",
    pdfSlug: "eu-poland",
    detail: EU_AI_ACT_DETAIL,
    verifiedAt: "2026-12-30",
  },
  "372": {
    id: "372",
    name: "Ireland",
    slug: "ireland",
    region: "Europe",
    framework: "EU Artificial Intelligence Act",
    authority:
      "European Commission / AI Office of Ireland (established 2 Aug 2026 under the Regulation of Artificial Intelligence Act 2026), coordinating a distributed network of sectoral competent authorities",
    status: "Enacted, phasing in",
    summary:
      "Ireland applies the EU AI Act directly as an EU member state and hosts EU headquarters for a number of AI-deploying multinationals, raising its practical enforcement profile. The AI Office of Ireland, established 2 Aug 2026 under the Regulation of Artificial Intelligence Act 2026 (signed 21 Jul 2026), is an independent statutory body that coordinates a distributed network of sectoral competent authorities.",
    pdfSlug: "eu-ireland",
    detail: EU_AI_ACT_DETAIL,
    verifiedAt: "2026-12-30",
  },
  "826": {
    id: "826",
    name: "United Kingdom",
    slug: "united-kingdom",
    region: "Europe",
    framework:
      "Pro-innovation, principles-based approach; a cross-sector \"Regulating for Growth Bill\" announced at the King's Speech (13 May 2026) would add statutory regulatory-sandboxing powers that could cover AI",
    authority: "Sector regulators (ICO, FCA, CMA, etc.), coordinated centrally",
    status: "Guidance only",
    summary:
      "The UK still has no standalone AI Act and continues to rely on sector regulators applying shared cross-sectoral principles. The King's Speech (13 May 2026) and a subsequent DBT announcement (8 Jul 2026) announced a \"Regulating for Growth Bill\", a general regulatory-reform and sandboxing bill, explicitly not an AI-specific law, though AI is named as one sector its sandbox powers could cover. Separately, Lord Holmes's private member's Artificial Intelligence (Regulation) Bill [HL] remains stalled at Lords committee stage (most recently debated 4 Jun 2026) with no government backing and no Commons stage reached. This remains a live, fast-moving policy area.",
    pdfSlug: "united-kingdom",
    detail: UK_DETAIL,
    verifiedAt: "2026-12-21",
  },
  "756": {
    id: "756",
    name: "Switzerland",
    slug: "switzerland",
    region: "Europe",
    framework: "No dedicated AI law; Council of Europe AI Convention signed, domestic consultation planned for spring 2027",
    authority: "Federal Council / FDJP, DETEC and FDFA (jointly) / sector regulators",
    status: "No dedicated AI law identified",
    summary:
      "Switzerland is not an EU member and still has no domestic AI-specific statute. It has signed, but not yet ratified, the Council of Europe Framework Convention on AI. On 28 Oct 2026 the Federal Council took note of progress: the Federal Office of Justice plans to open the consultation on binding measures to implement the Convention in spring 2027, covering transparency, data protection, non-discrimination, oversight and risk assessment. Existing law (the Federal Act on Data Protection and sector-specific rules) applies in the meantime.",
    pdfSlug: "switzerland",
    verifiedAt: "2026-12-30",
  },
  "578": {
    id: "578",
    name: "Norway",
    slug: "norway",
    region: "Europe",
    framework: "EEA extension of EU AI Act under discussion",
    authority: "Nkom (Norwegian Communications Authority)",
    status: "Proposed / draft legislation",
    summary:
      "As an EEA (not EU) member, Norway's incorporation of the EU AI Act into the EEA Agreement is still pending: no EEA Joint Committee Decision has been adopted. Norway's domestic implementing law (KI-loven) has not passed the Storting; the government held a further national hearing on the EU's Digital Omnibus changes (sent out 30 Oct 2026, closed 11 Dec 2026) and still plans to present the bill to the Storting in spring 2027 (per Regjeringen.no / Nkom.no).",
    pdfSlug: "norway",
    verifiedAt: "2026-12-30",
  },
  "710": {
    id: "710",
    name: "South Africa",
    slug: "south-africa",
    region: "Africa",
    framework: "POPIA Section 71 (automated decision-making)",
    authority: "Information Regulator (South Africa)",
    status: "In force",
    summary:
      "South Africa has no standalone AI law. POPIA Section 71 remains the operative binding hook for automated-decision-making accountability, and the anchor for AIC's own methodology. The Draft National AI Policy (gazetted 10 Apr 2026) was withdrawn in full by Cabinet after fictitious sources were found in its reference list. A revised policy is expected to go to Cabinet in March 2027; that is a target, not a firm commitment.",
    pdfSlug: "south-africa",
    detail: SOUTH_AFRICA_DETAIL,
    verifiedAt: "2026-12-07",
  },
  "404": {
    id: "404",
    name: "Kenya",
    slug: "kenya",
    region: "Africa",
    framework: "Artificial Intelligence Bill, 2026 (Senate Bill No. 4) + national AI strategy",
    authority: "Kenyan Senate / Ministry of ICT",
    status: "Proposed / draft legislation",
    summary:
      "Kenya has moved beyond its earlier non-binding national AI strategy: the Artificial Intelligence Bill, 2026 was published 19 February 2026 and read a First Time in the Senate on 2 April 2026. It proposes an Office of the Artificial Intelligence Commissioner, a four-tier risk classification system, mandatory impact assessments for high-risk systems, and penalties for non-compliance. The Senate's Standing Committee on Information, Communication and Technology tabled a report on 7 October 2026 recommending the Senate not proceed with the bill, pending finalisation of the government's national AI policy; the bill remained on the Senate Order Paper for Second Reading, with no floor vote taken, as of early December 2026 (per Senate Hansard and committee reporting). The ministry's draft Artificial Intelligence and Other Emerging Technologies Policy closed for comment on 4 August 2026 and is being revised, and the ministry is reported to be planning its own bill from January 2027. Separately, the Office of the Data Protection Commissioner released a non-binding Guidance Note on Artificial Intelligence (24 November 2026) explaining how the Data Protection Act, 2019 applies to AI systems that process personal data.",
    pdfSlug: "kenya",
    verifiedAt: "2026-12-21",
  },
  "566": {
    id: "566",
    name: "Nigeria",
    slug: "nigeria",
    region: "Africa",
    framework: "National AI Strategy (launched) + National Digital Economy and E-Governance Bill (pending)",
    authority: "National Information Technology Development Agency (NITDA)",
    status: "Proposed / draft legislation",
    summary:
      "Nigeria's National AI Strategy (NAIS) moved from draft to publicly launched policy in April 2025, per NITDA's own site. No AI-specific statute has been enacted: an earlier standalone AI bill (HB 942, 2023) was folded into the omnibus National Digital Economy and E-Governance Bill, which remains before the National Assembly. NITDA continues to issue non-binding guidance, including an October 2026 advisory on sharing data with public AI tools.",
    pdfSlug: "nigeria",
    verifiedAt: "2026-12-21",
  },
  "646": {
    id: "646",
    name: "Rwanda",
    slug: "rwanda",
    region: "Africa",
    framework: "National AI Policy (non-binding) + National Artificial Intelligence Agency (approved June 2026)",
    authority: "Ministry of ICT and Innovation / National Artificial Intelligence Agency",
    status: "Guidance only",
    summary:
      "Rwanda has a national AI policy (2023) setting ethical and economic-development principles. In June 2026 the Cabinet approved a National Artificial Intelligence Agency to coordinate AI development, adoption and oversight, and its first leaders were appointed in October 2026. No binding AI-specific legal obligations on companies have been identified to date.",
    pdfSlug: "rwanda",
    verifiedAt: "2026-11-30",
  },
  "784": {
    id: "784",
    name: "United Arab Emirates",
    slug: "united-arab-emirates",
    region: "Middle East",
    framework: "Federal Decree-Law No. 7 of 2026 on AI use by federal government entities + national AI strategy",
    authority: "Artificial Intelligence and Data Authority / DIFC, ADGM free-zone regulators",
    status: "In force",
    summary:
      "The UAE now has a binding federal AI law, but for government only. Federal Decree-Law No. 7 of 2026, announced on 8 Dec 2026, governs how federal entities, and those entrusted with their functions, use AI: risk assessment, human review, disclosure where AI plays a material part in a decision that legally affects someone, and protection of appeal rights. It does not cover private companies or the free zones. According to a Clifford Chance briefing (Dec 2026), it took effect on 15 Oct 2026 with a year for existing uses to comply, and a separate law (No. 10 of 2026) puts the Artificial Intelligence and Data Authority, announced in June 2026, on a statutory footing from 1 Jan 2027. We have not yet read the official text of either law. There is no general AI law for the private sector; free-zone initiatives (DIFC, ADGM) continue alongside.",
    pdfSlug: "uae",
    verifiedAt: "2026-12-30",
  },
  "682": {
    id: "682",
    name: "Saudi Arabia",
    slug: "saudi-arabia",
    region: "Middle East",
    framework:
      "SDAIA AI Ethics Principles (2023, voluntary) + National AI Risk Management Framework (2026) + draft \"Responsible AI Policy\" (not yet finalized)",
    authority: "Saudi Data & AI Authority (SDAIA)",
    status: "Voluntary framework",
    summary:
      "SDAIA's 2023 AI Ethics Principles remain voluntary guidance. In July 2026 SDAIA launched a National Artificial Intelligence Risk Management Framework, a common method for public and private bodies to identify, assess, treat and monitor AI risks; the official announcement does not say it is mandatory. SDAIA has also drafted a more prescriptive \"Responsible AI Policy\" (public consultation closed 3 May 2026), introducing a four-tier risk classification and binding-style obligations (watermarking, provenance tracking, audits), but as of this review it has not been finalized or brought into force. No binding AI-specific statute is yet in effect.",
    pdfSlug: "saudi-arabia",
    verifiedAt: "2026-12-30",
  },
  "376": {
    id: "376",
    name: "Israel",
    slug: "israel",
    region: "Middle East",
    framework: "National AI policy / regulation principles (non-binding)",
    authority: "Ministry of Innovation, Science and Technology",
    status: "Guidance only",
    summary:
      "Israel has published a non-binding policy document (finalised Dec 2023, Ministry of Innovation, Science and Technology with the Ministry of Justice) proposing a principles-based, sector-led approach to AI regulation, drawing on existing regulators rather than a single new AI law. No AI-regulation bill is pending before the Knesset; a separate, narrower bill to designate AI data-centre server farms as national infrastructure passed its first reading in 2026 but is not an AI-governance statute.",
    pdfSlug: "israel",
    verifiedAt: "2026-12-07",
  },
  "156": {
    id: "156",
    name: "China",
    slug: "china",
    region: "Asia-Pacific",
    framework: "Cybersecurity Law (AI provision) + CAC-administered AI rules; draft Artificial Intelligence Law before the legislature",
    authority: "Cyberspace Administration of China (CAC)",
    status: "In force",
    summary:
      "China regulates AI through a series of targeted CAC-administered rules rather than one omnibus law: the Generative AI Interim Measures, the Algorithm Recommendation regulations, Deep Synthesis rules, and new Interim Measures for AI Anthropomorphic Interactive Services (effective 15 Jul 2026). AI governance now also has a basis directly in national law: the Cybersecurity Law was amended, effective 1 Jan 2026, to add a provision on the safe development of AI. A comprehensive Artificial Intelligence Law is now before the legislature: the draft, 81 articles in six chapters, was submitted to the National People's Congress Standing Committee for a first reading on 28 Dec 2026. It would set up tiered and categorised governance, a national coordination mechanism and legal liability. It has not been enacted.",
    pdfSlug: "china",
    verifiedAt: "2026-12-30",
  },
  "392": {
    id: "392",
    name: "Japan",
    slug: "japan",
    region: "Asia-Pacific",
    framework: "AI Promotion Act + AI Basic Plan + AI Guidelines for Business",
    authority: "Cabinet AI Strategy Headquarters / METI",
    status: "In force",
    summary:
      "Japan enacted the AI Promotion Act in 2025 (effective June 2025), a binding but non-punitive framework law setting government AI-strategy duties and a business best-efforts obligation, enforced only through public disclosure rather than fines. The Cabinet adopted the first AI Basic Plan under the Act on 23 Dec 2025, and a second plan followed in July 2026; both set government policy rather than duties for companies. The non-binding AI Guidelines for Business continue to apply alongside it.",
    pdfSlug: "japan",
    verifiedAt: "2026-12-30",
  },
  "410": {
    id: "410",
    name: "South Korea",
    slug: "south-korea",
    region: "Asia-Pacific",
    framework: "AI Framework Act (Basic Act on AI)",
    authority: "Ministry of Science and ICT",
    status: "In force",
    summary:
      "South Korea's Basic Act on AI Development and Trust took effect on 22 January 2026 and remains in force. A partial amendment (Act No. 21311) and a revised Enforcement Decree took effect 21 July 2026, adding an AI product/service certification scheme with public-procurement incentives, an expanded definition of vulnerable groups, and new AI-usage-cost and startup-funding support. It is one of the first comprehensive binding AI statutes outside the EU, confirmed via the Korea Legislation Research Institute's statute mirror of the current law.go.kr text.",
    pdfSlug: "south-korea",
    verifiedAt: "2026-12-07",
  },
  "702": {
    id: "702",
    name: "Singapore",
    slug: "singapore",
    region: "Asia-Pacific",
    framework: "Model AI Governance Framework (MGF) + Model AI Governance Framework for Agentic AI",
    authority: "Infocomm Media Development Authority (IMDA)",
    status: "Voluntary framework",
    summary:
      "Singapore's original MGF remains the core voluntary governance reference, paired with the AI Verify testing toolkit. IMDA released a companion Model AI Governance Framework for Agentic AI in January 2026 and updated it on 20 May 2026, extending the same voluntary approach to agentic AI systems. Neither is binding cross-sector legislation.",
    pdfSlug: "singapore",
    verifiedAt: "2026-12-21",
  },
  "356": {
    id: "356",
    name: "India",
    slug: "india",
    region: "Asia-Pacific",
    framework: "IT Rules amendment on synthetic media (in force) + India AI Governance Guidelines",
    authority: "Ministry of Electronics and Information Technology (MeitY)",
    status: "In force",
    summary:
      "MeitY notified binding amendments to the IT (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021 (G.S.R. 120(E), notified 10 February 2026), which took effect 20 February 2026, requiring labelling of synthetic/AI-generated content, user declarations, and takedown obligations. MeitY separately released the non-binding India AI Governance Guidelines (the \"Sutras\") in November 2025, not the same month as the IT Rules amendment. A further draft Second Amendment on intermediary compliance, released 30 March 2026 and revised 21 April 2026, remained unnotified as of the most recent tracking available. No standalone comprehensive AI statute has been identified beyond these IT Rules amendments.",
    pdfSlug: "india",
    verifiedAt: "2026-12-21",
  },
  "036": {
    id: "036",
    name: "Australia",
    slug: "australia",
    region: "Asia-Pacific",
    framework: "Guidance for AI Adoption (evolved from the Voluntary AI Safety Standard) + National AI Plan (existing law, no new AI statute)",
    authority:
      "Department of Industry, Science and Resources; Prime Minister's Office (frontier AI safety legislation announced, not yet introduced)",
    status: "Voluntary framework",
    summary:
      "The government's National AI Plan (December 2025) confirmed it would not proceed, for now, with the previously proposed mandatory guardrails for high-risk AI generally, and the Department of Industry, Science and Resources' voluntary Guidance for AI Adoption (October 2025) remains the general-purpose reference. On 10 Nov 2026 the Prime Minister announced plans to legislate mandatory safety and security obligations specifically for frontier AI developers (security controls, risk management, independent model evaluation, incident notification, published safety frameworks), enforced by a proposed new AI safety regulator working alongside the Australian AI Safety Institute. No bill had been introduced in Parliament as of this review.",
    pdfSlug: "australia",
    verifiedAt: "2026-12-21",
  },
  "554": {
    id: "554",
    name: "New Zealand",
    slug: "new-zealand",
    region: "Asia-Pacific",
    framework: "New Zealand's Strategy for Artificial Intelligence + voluntary AI business guidance (no dedicated AI statute)",
    authority: "Ministry of Business, Innovation and Employment (MBIE)",
    status: "Voluntary framework",
    summary:
      "No AI-specific statute has been enacted. MBIE's July 2025 Strategy for Artificial Intelligence and accompanying voluntary business guidance state that existing privacy and consumer-protection law applies to AI without additional regulatory overlay. A narrow Member's Bill (Deepfake Digital Harm and Exploitation Bill) targeting non-consensual sexual deepfakes passed its first reading and reached select committee in 2026, but is not a general AI-governance statute and has not been enacted.",
    pdfSlug: "new-zealand",
    verifiedAt: "2026-12-07",
  },
};

export function getCountryRegulation(id: string): CountryRegulation | undefined {
  return regulatoryData[id];
}

/**
 * Maps a jurisdiction label (as tagged on a policy update in Notion) to the ISO
 * numeric country codes it covers on the map.
 *
 * The indirection exists because updates are written about legal instruments,
 * not countries: one Digital Omnibus item applies to every EU member state, and
 * duplicating it across seven tags would mean seven places to get wrong. The
 * label set here must stay in step with the Jurisdictions multi-select options
 * in the Notion database — a label with no entry here simply matches nothing,
 * which fails quietly and visibly rather than crashing the map.
 */
export const JURISDICTION_COUNTRIES: Record<string, string[]> = {
  // The seven EU member states currently on the map.
  "European Union": ["250", "276", "380", "724", "528", "616", "372"],
  "South Africa": ["710"],
  "United States": ["840"],
  "United Kingdom": ["826"],
  Canada: ["124"],
  Brazil: ["076"],
  China: ["156"],
  Japan: ["392"],
  "South Korea": ["410"],
  Singapore: ["702"],
  India: ["356"],
  Australia: ["036"],
  // Applies everywhere on the map rather than to one country.
  Global: Object.keys(regulatoryData),
};

/** Country codes an update touches, given its jurisdiction labels. */
export function countriesForJurisdictions(labels: string[]): string[] {
  const codes = new Set<string>();
  for (const label of labels) {
    for (const code of JURISDICTION_COUNTRIES[label] ?? []) codes.add(code);
  }
  return [...codes];
}

/** Every mapped jurisdiction, for route generation and listings. */
export function allJurisdictions(): CountryRegulation[] {
  return Object.values(regulatoryData).sort((a, b) => a.name.localeCompare(b.name));
}

/** Look a jurisdiction up by its URL slug. */
export function jurisdictionBySlug(slug: string): CountryRegulation | undefined {
  return Object.values(regulatoryData).find((c) => c.slug === slug);
}
