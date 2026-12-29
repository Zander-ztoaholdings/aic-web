import Link from "next/link";
import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { PLATFORM_AREAS } from "@/app/data/platform-data";
import RuleBadge from "../RuleBadge";
import LazyFilm from "./LazyFilm";
import "./home.css";

// The rules a client's AI is already held to. Statuses and dates match
// regulatory-data.ts, which carries the sources; nothing here goes further.
const RULES = [
  { name: "POPIA section 71", where: "South Africa", status: "In force", href: "/regulatory-map/south-africa", badge: { top: "POPIA", bottom: "s71", ring: "South Africa" }, look: "gold tall" },
  { name: "EU AI Act", where: "European Union", status: "High-risk duties from 2 Dec 2027", href: "/regulatory-map", badge: { top: "AI Act", bottom: "EU", ring: "European Union" }, look: "full" },
  { name: "GDPR article 22", where: "European Union", status: "In force", href: "/regulatory-map", badge: { top: "GDPR", bottom: "Art 22", ring: "European Union" }, look: "pale" },
  { name: "ISO/IEC 42001", where: "International", status: "Certifiable standard", href: "/platform", badge: { top: "42001", bottom: "ISO/IEC", ring: "International" }, look: "steel" },
];

const LISTS = [
  {
    title: "What the standard maps to",
    label: "The standard",
    items: [
      "POPIA section 71: rights around decisions based solely on automated processing",
      "GDPR article 22: no solely automated decision with significant effect",
      "EU AI Act: human oversight, logging and accountability for high-risk systems",
      "ISO/IEC 42001: roles, risk and impact assessment, life-cycle controls",
      "NIST AI RMF: the reference many global buyers and insurers use",
    ],
    link: { href: "/standard", label: "Read the standard" },
  },
  {
    title: "What the platform tracks for you",
    label: "The platform",
    items: [
      "Twenty frameworks to switch on, from POPIA and GDPR to ISO 27001 and SOC 2",
      "Each requirement, with the evidence behind it",
      "Evidence collected once counts for every framework it supports",
      "Your own framework, added alongside the rest",
    ],
    link: { href: "/platform", label: "See the platform" },
  },
  {
    title: "Industry frameworks",
    label: "By industry",
    items: [
      "Process engineering: IEC 61511 and safety integrity levels",
      "Financial services: SR 11-7 model risk management",
      "Medical devices: IEC 62304, GMLP and PCCP",
      "AI mapped against the disciplines your sector already audits",
    ],
    link: { href: "/frameworks", label: "Industry frameworks" },
  },
];

// One picture for each platform area: three from the product, filmed with
// sample data, and one from AIC's own film (sources in HeroFilm.tsx).
const AREA_PICTURES: Record<string, string> = {
  overview: "/home/register.jpg",
  compliance: "/home/frameworks.jpg",
  risk: "/home/risk.jpg",
  certification: "/home/signing.jpg",
};

function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="tag">
      <i aria-hidden="true" />
      {children}
    </span>
  );
}

/** Everything on the home page after the stack. It slides up over the stack's last screen. */
export default function HomeSections() {
  return (
    <div id="below-stack" className="aic-home home-page">
      <section className="mark" aria-label="The AIC mark">
        <LazyFilm src="/media/aic-hero-desktop.mp4" poster="/media/aic-hero-desktop-poster.jpg" />
        <svg viewBox="0 0 110 180" role="img" aria-label="AIC: methodology assessed, aiccertified.cloud">
          <path d="M36,1 L1,1 L1,179 L36,179 M74,1 L109,1 L109,179 L74,179" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="square" />
          <g fill="#fff" textAnchor="middle" fontFamily="'Space Grotesk','Helvetica Neue',Arial,sans-serif">
            <text x="55" y="21" fontSize="7.5" letterSpacing="2.5">METHODOLOGY</text>
            <text x="55" y="33" fontSize="7.5" letterSpacing="2.5">ASSESSED</text>
            <text x="55" y="100" fontSize="42" fontWeight="700" letterSpacing="6">AIC</text>
            <text x="55" y="153" fontSize="5.5" letterSpacing="1.5" opacity="0.6">AICCERTIFIED.CLOUD</text>
          </g>
          <path d="M8,43 H102 M8,126 H102" stroke="#fff" opacity="0.4" />
        </svg>
      </section>

      <div className="paper">
        <section className="block" aria-labelledby="rules-title">
          <div className="intro">
            <h2 id="rules-title">The laws and frameworks your AI is already held to</h2>
            <div>
              <p>
                Each requirement in the AIC standard is mapped to the law or framework it helps you
                meet, and the platform tracks them for you. Where a country stands, with its sources
                and the date we last checked, is on the regulatory map.
              </p>
              <div className="buttons">
                <Link href="/regulatory-map" className="button solid">Open the regulatory map</Link>
                <Link href="/frameworks" className="button">Industry frameworks</Link>
              </div>
            </div>
          </div>
          <div className="grid">
            {RULES.map((r, i) => (
              <Link key={r.name} href={r.href} className={`card rule ${r.look}`}>
                <span className="picture">
                  <Tag>{r.where}</Tag>
                  <RuleBadge id={`home-${i}`} {...r.badge} className="badge" />
                </span>
                <span className="words">
                  <strong>{r.name}</strong>
                  <span>{r.status}</span>
                </span>
              </Link>
            ))}
          </div>
          <div className="thirds">
            {LISTS.map((l) => (
              <div key={l.title} className="card list">
                <Tag>{l.label}</Tag>
                <h3>{l.title}</h3>
                <ul>
                  {l.items.map((t) => (
                    <li key={t}>
                      <Check size={16} aria-hidden />
                      {t}
                    </li>
                  ))}
                </ul>
                <Link href={l.link.href} className="more">{l.link.label}</Link>
              </div>
            ))}
          </div>
        </section>

        <section className="block" aria-labelledby="platform-title">
          <div className="grid">
            <div className="card story tall">
              <Tag>The platform</Tag>
              <h2 id="platform-title">Between audits, the record keeps itself</h2>
              <p>
                Every AI system you run and who answers for it, the decisions it makes, the
                frameworks you are held to, and evidence AIC reads every night from the systems
                you already use. Nothing in it raises or lowers your chance of certification; it
                is where the record lives that an audit then tests.
              </p>
              <Link href="/platform" className="button gold">See what the platform does</Link>
              <div className="screen">
                <LazyFilm src="/media/platform-tour.mp4" poster="/media/platform-tour-poster.jpg" />
              </div>
            </div>
            {PLATFORM_AREAS.map((a) => (
              <Link key={a.id} href={`/platform#${a.id}`} className="card area">
                <span className="picture">
                  <img src={AREA_PICTURES[a.id]} alt="" loading="lazy" />
                </span>
                <span className="words">
                  <Tag>{a.name}</Tag>
                  <strong>{a.summary}</strong>
                  <span>{a.features.map((f) => f.name).join(", ")}</span>
                </span>
              </Link>
            ))}
          </div>
          <p className="note">Karoo Lending (Demo) is sample data.</p>
        </section>
      </div>
    </div>
  );
}
