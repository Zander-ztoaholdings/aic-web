import type { Metadata } from "next";
import Link from "next/link";
import Row from "@/app/components/Row";
import Tag from "@/app/components/Tag";
import "@/app/components/page.css";
import { pageMetadata, SITE_URL, breadcrumbLd } from "@/lib/seo";
import { SECTIONS } from "@/app/data/security";

export const metadata: Metadata = pageMetadata({
  path: "/trust",
  title: "Trust centre: security, privacy and independence",
  description: "How AIC protects your data, keeps organisations apart, stays independent of what it certifies, and where its accreditation stands, in one place.",
  cardKicker: "Trust centre",
});

const PLATFORM = process.env["NEXT_PUBLIC_PLATFORM_URL"] || "https://app.aiccertified.cloud";

/**
 * AIC's own trust centre. A certification body asking clients for evidence
 * should publish its own. Everything here is a link to the page that states
 * it in full, or an item from /security, so nothing is claimed twice in two
 * different ways.
 */
export default function TrustPage() {
  const glance = SECTIONS.flatMap((s) => s.items.slice(0, 1).map((i) => ({ area: s.title, item: i })));
  const DOCS = [
    { title: "Security", text: "Encryption, separation between organisations, who at AIC can see what, backups, and reporting a vulnerability.", href: "/security" },
    { title: "Privacy notice", text: "What personal information AIC holds, why, for how long, who else processes it, and your rights under POPIA.", href: "/privacy" },
    { title: "Impartiality", text: "How AIC keeps certification independent of the platform, of partners and of commercial pressure.", href: "/impartiality" },
    { title: "Governance and disclosures", text: "Methodology, appeals and accreditation status, stated plainly.", href: "/disclosures" },
    { title: "Terms", text: "The terms for using the website and the platform.", href: "/terms" },
    { title: "The standard", text: "Every requirement AIC assesses against, published in full.", href: "/standard" },
  ];
  const ld = [
    { "@context": "https://schema.org", "@type": "WebPage", name: "AIC trust centre", url: `${SITE_URL}/trust`, about: { "@id": `${SITE_URL}/#organization` } },
    breadcrumbLd([{ name: "Home", path: "/" }, { name: "Trust centre", path: "/trust" }]),
  ];
  return (
    <div className="aic-page inner">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="opening short">
        <div className="say">
          <Tag>Trust centre</Tag>
          <div>
            <h1>We ask for evidence, so we publish ours</h1>
            <p>
              How AIC protects the information you give it, keeps organisations apart, stays independent
              of what it certifies, and where its own accreditation stands.
            </p>
          </div>
        </div>
      </section>

      <div className="paper">
        <section className="block" aria-labelledby="glance-title">
          <div className="intro">
            <h2 id="glance-title">At a glance</h2>
            <p><Link href="/security">Read the full security page</Link></p>
          </div>
          <div className="terms">
            {glance.map((g) => (
              <Row key={g.area} level={3} title={g.area}>
                <p>{g.item}</p>
              </Row>
            ))}
          </div>
        </section>

        <section className="block closing" aria-labelledby="accreditation-title">
          <h2 id="accreditation-title">AIC is not yet accredited.</h2>
          <div>
            <p>
              Our disclosures page says exactly what that means for a certificate AIC issues today, and
              what it does not mean.
            </p>
            <div className="buttons">
              <Link href="/disclosures#accreditation" className="button gold">Accreditation status</Link>
            </div>
          </div>
        </section>

        <section className="block" aria-labelledby="documents-title">
          <div className="intro">
            <h2 id="documents-title">Documents</h2>
          </div>
          <div className="thirds">
            {DOCS.map((d) => (
              <Link key={d.href} href={d.href} className="card">
                <span className="words">
                  <strong>{d.title}</strong>
                  <span>{d.text}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="block offer first plain" aria-labelledby="check-title">
          <h2 id="check-title">Check something you were given</h2>
          <div>
            <p>
              Confirm a certificate is genuine and current, or check that an evidence pack was issued by
              AIC and has not been changed. The pack stays on your computer.
            </p>
            <div className="buttons">
              <Link href="/verify" className="button solid">Check a certificate</Link>
              <a href={`${PLATFORM}/verify-pack`} className="button">Check an evidence pack</a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
