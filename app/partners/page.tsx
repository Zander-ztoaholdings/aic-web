import type { Metadata } from "next";
import Link from "next/link";
import Row from "@/app/components/Row";
import Tag from "@/app/components/Tag";
import "@/app/components/page.css";
import "@/app/components/record.css";
import { pageMetadata, SITE_URL, breadcrumbLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/partners",
  title: "Partner programme for AI accountability",
  description: "How law firms, privacy consultants, auditors, HR and AI technology companies and insurers partner with AIC, and the independence rules every partner keeps.",
  cardKicker: "Partners",
});

const KINDS = [
  { title: "Advisers who introduce clients", who: "POPIA and privacy law firms, data protection consultants, ISO and governance auditors.", how: "You introduce organisations that need to show who answers for their automated decisions. We pay an introduction fee on clients who sign for the platform. You keep advising your client; we never do." },
  { title: "Technology companies", who: "HR and recruitment platforms, credit and fraud models, AI vendors whose products decide about people.", how: "Help your customers stay accountable for the decisions your product makes: answer their supplier AI questions once, connect to the platform, and show what your product lets them oversee." },
  { title: "Insurers and brokers", who: "Cyber, liability and specialist underwriters, and the brokers who place them.", how: "Read a client's record, with their permission, as evidence of whether a person really answers for its AI decisions.", href: "/insurers" },
];

const RULES = [
  "Partners never sell, price or influence AIC certification. Only AIC decides who is certified, and only against the published standard.",
  "Partnering with AIC does not certify the partner, its products or its clients.",
  "An introduction fee is paid for platform clients only, never for a certification outcome.",
  "AIC does not consult on the systems it certifies, and does not refer clients to a partner for work on systems AIC is assessing.",
];

export default function PartnersPage() {
  const ld = [
    { "@context": "https://schema.org", "@type": "WebPage", name: "AIC partner programme", url: `${SITE_URL}/partners`, publisher: { "@id": `${SITE_URL}/#organization` } },
    breadcrumbLd([{ name: "Home", path: "/" }, { name: "Partners", path: "/partners" }]),
  ];
  return (
    <div className="aic-page inner">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="opening short">
        <div className="say">
          <Tag>Partner programme</Tag>
          <div>
            <h1>Partner with AIC, on terms that keep certification independent</h1>
            <div>
              <p>
                Your clients are being asked who answers for their automated decisions. We help them
                answer it with evidence.
              </p>
              <div className="buttons">
                <Link href="/contact?topic=partnership" className="button gold">Talk to us about partnering</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="paper">
        <section className="block" aria-labelledby="kinds-title">
          <div className="intro">
            <h2 id="kinds-title">How we work together</h2>
          </div>
          <div className="terms">
            {KINDS.map((k) => (
              <Row key={k.title} level={3} title={k.title} aside={<p className="under">{k.who}</p>}>
                <p>{k.how}</p>
                {k.href && <p><Link href={k.href}>How it works for insurers</Link></p>}
              </Row>
            ))}
          </div>
        </section>

        <section className="block in-full" aria-labelledby="rules-title">
          <div className="right">
            <h2 id="rules-title">Rules every partner keeps</h2>
            <p className="note">They follow from our <Link href="/impartiality">impartiality commitments</Link>.</p>
          </div>
          <ol>
            {RULES.map((r, i) => (
              <li key={r}>
                <span className="number">{String(i + 1).padStart(2, "0")}</span>
                <p>{r}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
