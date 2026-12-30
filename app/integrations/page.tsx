import type { Metadata } from "next";
import Link from "next/link";
import Tag from "@/app/components/Tag";
import { pageMetadata, SITE_URL, breadcrumbLd } from "@/lib/seo";
import { INTEGRATIONS } from "@/app/data/integrations";
import IntegrationsLibrary from "./IntegrationsLibrary";
import "@/app/components/page.css";
import "./integrations.css";

export const metadata: Metadata = pageMetadata({
  path: "/integrations",
  title: "Integrations: the systems AIC reads",
  description: "The AIC platform reads GitHub, Microsoft 365, OpenAI, Anthropic, your HR system, cloud accounts and more with read-only access, and records what changed.",
  cardKicker: "Integrations",
});


const HOW = [
  { title: "Read-only, always", text: "AIC cannot change your code, your settings or your models. Where a provider allows it, you run the exporter and AIC never holds your key." },
  { title: "Checked every night", text: "Each connection is read nightly and every change is written to your continuity record, so evidence is current rather than collected once a year." },
  { title: "Collected once, used everywhere", text: "One piece of evidence counts for every framework it supports: the AIC standard, POPIA, ISO 27001, ISO/IEC 42001 and the others you track." },
];

const IN_BRIEF = [
  ["Integrations", INTEGRATIONS.length],
  ["Live", INTEGRATIONS.filter((i) => i.status === "live").length],
  ["Access", "Read-only"],
  ["Checked", "Every night"],
];

/**
 * Honest status, per the platform's own catalogue: the core connections the
 * platform was built around are live; newer connectors are marked as built
 * until each has run against a real client account.
 */
export default function IntegrationsPage() {
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "AIC integrations",
      url: `${SITE_URL}/integrations`,
      about: { "@type": "SoftwareApplication", name: "AIC platform" },
      hasPart: INTEGRATIONS.map((i) => ({ "@type": "Thing", name: i.name, description: i.reads })),
    },
    breadcrumbLd([{ name: "Home", path: "/" }, { name: "The platform", path: "/platform" }, { name: "Integrations", path: "/integrations" }]),
  ];

  return (
    <div className="aic-page inner integrations">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <section className="opening">
        <div className="say">
          <Tag>
            <span><Link href="/platform">The platform</Link> / Integrations</span>
          </Tag>
          <div>
            <h1>Evidence from the systems you already run</h1>
            <p>
              Connect your code, cloud, identity, HR and AI providers. AIC reads them with read-only
              access, checks them every night and records what changed, so your evidence stays
              current without questionnaires.
            </p>
            <div className="buttons">
              <Link href="/contact?topic=platform" className="button gold">Book a walk-through</Link>
              <a href="#library" className="button">Browse all {INTEGRATIONS.length} integrations</a>
            </div>
          </div>
        </div>
        <dl className="numbers-in-brief">
          {IN_BRIEF.map(([name, value]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd className={typeof value === "string" ? "text" : undefined}>{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="paper">
        <section className="block" aria-label="How AIC reads your systems">
          <ul className="thirds how">
            {HOW.map(({ title, text }) => (
              <li key={title} className="card">
                <h2>{title}</h2>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="library" className="block" aria-labelledby="library-title">
          <div className="intro">
            <h2 id="library-title">All integrations</h2>
            <p>
              Live connections are the ones the platform was built around, and are listed first.
              Those marked &ldquo;built&rdquo; are written and tested against each provider&apos;s
              published interface. We list them separately until each has run against a real client
              account, and move them to live when it has.
            </p>
          </div>
          <IntegrationsLibrary />
          <div className="thirds two">
            <Link href="/platform/decision-log" className="card">
              <span className="words">
                <strong>Your own systems, through the API</strong>
                <span>Any system that makes a decision can record it in your decision log, and hold it for a person to review.</span>
              </span>
            </Link>
            <Link href="/platform/api-and-mcp" className="card">
              <span className="words">
                <strong>Your own tools, reading AIC</strong>
                <span>A read-only API and MCP server for your dashboards and AI assistants.</span>
              </span>
            </Link>
          </div>
        </section>

        <section className="block closing" aria-labelledby="closing-title">
          <h2 id="closing-title">Need a system that is not here?</h2>
          <div>
            <p>Tell us which. Requests from clients decide what we build next.</p>
            <div className="buttons">
              <Link href="/contact?topic=platform" className="button gold">Request an integration</Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
