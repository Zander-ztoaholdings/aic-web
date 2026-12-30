import type { Metadata } from "next";
import { pageMetadata, SITE_URL } from "@/lib/seo";
import Link from "next/link";
import Row from "@/app/components/Row";
import Tag from "@/app/components/Tag";
import { CAPABILITIES } from "@/app/data/capabilities";
import { SCENES } from "@/app/data/capability-mocks";
import PlatformTour from "@/app/components/product/PlatformTour";
import MockScene from "@/app/components/product/MockScene";
import { PLATFORM_AREAS, TRACKED_FRAMEWORKS, CONNECTOR_GROUPS } from "@/app/data/platform-data";
import { Buttons, PlatformClosing } from "./parts";

export const metadata: Metadata = pageMetadata({
  path: "/platform",
  title: "AI governance and compliance platform",
  description: "Your AI estate on the record: systems and owners, decisions, risks, and 20 frameworks such as POPIA, ISO 42001 and the EU AI Act, with evidence from your systems.",
  cardTitle: "Your AI estate, kept on the record",
  cardKicker: "The AIC platform",
});

/**
 * /platform: what app.aiccertified.cloud does.
 *
 * The line between tools and certification is stated straight after the
 * opening, before any feature: nothing done in the platform raises or lowers
 * the chance of certification. The workspace's own four menus structure the
 * detail, so a reader who signs up finds things where this page said they would
 * be. Every feature listed exists.
 */

const TOUR = ["ai-register", "risk-management", "supplier-ai-review", "decision-log", "evidence-packs", "trust-page"];

export default function PlatformPage() {
  const tabs = TOUR.map((slug) => ({ name: CAPABILITIES.find((c) => c.slug === slug)!.name, mock: SCENES[slug].hero }));
  return (
    <div className="aic-page inner">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "AIC platform",
              applicationCategory: "BusinessApplication",
              operatingSystem: "Web",
              url: `${SITE_URL}/platform`,
              description: "A workspace that keeps an organisation's AI estate on the record: systems and accountable owners, decisions, risks, and evidence mapped to 20 compliance frameworks.",
              featureList: CAPABILITIES.map((c) => c.name),
              publisher: { "@id": `${SITE_URL}/#organization` },
            },
            {
              "@context": "https://schema.org",
              "@type": "ItemList",
              name: "What the AIC platform does",
              itemListElement: CAPABILITIES.map((c, n) => ({ "@type": "ListItem", position: n + 1, name: c.name, url: `${SITE_URL}/platform/${c.slug}` })),
            },
          ]),
        }}
      />

      <section className="opening product">
        <div className="say">
          <Tag>The AIC platform</Tag>
          <div>
            <h1>Your AI estate, kept on the record</h1>
            <p>
              Every AI system you run and the person who answers for it, the decisions those systems
              make, the frameworks you are held to, and the evidence your own systems already
              produce, read every night.
            </p>
            <Buttons />
          </div>
        </div>
        <div className="show">
          <PlatformTour tabs={tabs} />
        </div>
      </section>

      <div className="paper">
        {/* The line, before any feature. */}
        <section className="block offer first plain" aria-labelledby="line-title">
          <h2 id="line-title">Tools on one side, the audit on the other</h2>
          <div>
            <p>
              The platform is where you keep your record. Certification is an independent audit of
              it. Using the platform, or any tool in it, neither raises nor lowers your chance of
              being certified, and an assessor treats evidence the same way wherever it came from.
            </p>
            <p>
              That separation is what lets AIC offer tools at all while staying impartial. It is set
              out in full in the <Link href="/impartiality">impartiality statement</Link>.
            </p>
          </div>
        </section>

        <section className="block products" aria-labelledby="products">
          <div className="intro">
            <h2 id="products">What it does</h2>
          </div>
          <div className="thirds">
            {CAPABILITIES.map((c) => (
              <Link key={c.slug} href={`/platform/${c.slug}`} className="card">
                <span aria-hidden="true" className="scene">
                  <MockScene mock={SCENES[c.slug].points[0]} compact />
                </span>
                <span className="words">
                  <strong>{c.name}</strong>
                  <span>{c.lede}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* The workspace's own four menus. */}
        <section className="block" aria-labelledby="workspace">
          <div className="intro">
            <h2 id="workspace">Four menus, everything in its place</h2>
            <p>The page follows the workspace, so what you read here is where you will find it.</p>
          </div>
          <div className="terms">
            {PLATFORM_AREAS.map((area) => (
              <Row key={area.id} id={area.id} level={3} title={area.name} aside={<p className="under">{area.summary}</p>}>
                <dl>
                  {area.features.map((f) => (
                    <div key={f.name}>
                      <dt>{f.href ? <Link href={f.href}>{f.name}</Link> : f.name}</dt>
                      <dd>{f.what}</dd>
                    </div>
                  ))}
                </dl>
              </Row>
            ))}
          </div>
        </section>

        <section className="block" aria-labelledby="more">
          <div className="intro">
            <h2 id="more">What it tracks, reads and shares</h2>
          </div>
          <div className="terms">
            <Row level={3} title={`${TRACKED_FRAMEWORKS.length} frameworks to track`}>
              <p>
                A mapping says this evidence usually supports this requirement. It is not an
                auditor&apos;s conclusion, and the platform shows plainly which requirements it does
                not cover. To see which apply where you operate, open a country on the{" "}
                <Link href="/regulatory-map">regulatory map</Link>.
              </p>
              <p>{TRACKED_FRAMEWORKS.map((f) => f.name).join(", ")}.</p>
            </Row>
            <Row level={3} title="Systems AIC can read">
              <p>
                Read-only, and you can remove AIC&apos;s access from your side at any time. A
                connector AIC has not yet seen working against a real client account is marked new in
                the platform until it has. <Link href="/integrations">All integrations</Link>
              </p>
              <dl>
                {CONNECTOR_GROUPS.map((g) => (
                  <div key={g.group}>
                    <dt>{g.group}</dt>
                    <dd>{g.names.join(", ")}</dd>
                  </div>
                ))}
              </dl>
            </Row>
            <Row
              id="agents"
              level={3}
              title="Agents, if you want them"
              aside={<p className="under">Optional, and no bearing on certification.</p>}
            >
              <p>
                You can run your own AI agents from the platform, with what each one may reach and
                spend fixed before it starts. An agent can only use the tools you give it, such as
                calls to the web addresses you allow, or one SharePoint site, library or folder, and
                every step it takes is checked against that scope and kept in a record that shows if
                anything was changed afterwards.
              </p>
              <p>
                The agent is declared on your AI estate like any other system, with a named person
                accountable for it. Running agents through AIC is a convenience, not a route to
                certification, and choosing not to changes nothing.
              </p>
            </Row>
            <Row
              id="insurers"
              level={3}
              title="Sharing with your insurer"
              aside={<p className="under">On your terms, and only observations.</p>}
            >
              <p>
                If your insurer asks, you can issue them a key from your workspace. With it they read
                an extract of your record: counts, coverage, rates and dates, each traceable to
                something on the record. It is built from the same source as your own overview, so
                what your insurer sees is never a different picture from the one you manage.
              </p>
              <p>
                The extract carries no rating and no recommendation. Pricing and acceptance are the
                insurer&apos;s decisions, not AIC&apos;s. You can withdraw the key whenever you
                choose. <Link href="/insurers">What AIC offers insurers</Link>
              </p>
            </Row>
          </div>
        </section>

        <PlatformClosing
          title="Start with what you already run"
          text="Registration is a short form. A set-up guide then walks you through declaring your first system, connecting your first source of evidence and choosing the frameworks you track."
        />
      </div>
    </div>
  );
}
