import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata, SITE_URL, breadcrumbLd } from "@/lib/seo";
import Row from "@/app/components/Row";
import Tag from "@/app/components/Tag";
import "@/app/components/page.css";
import "./glossary.css";
import { TERMS } from "@/app/data/glossary";

export const metadata: Metadata = pageMetadata({
  path: "/glossary",
  title: "AI governance glossary: terms defined plainly",
  description: "Automated decision, human in the loop, disparate impact, conformity assessment, POPIA, King V and more: the terms of AI governance, defined in a sentence or two.",
  cardTitle: "AI governance glossary",
  cardKicker: "Glossary",
});

export default function GlossaryPage() {
  const terms = [...TERMS].sort((a, b) => a.term.localeCompare(b.term));
  const letters = [...new Set(terms.map((t) => t.term[0].toUpperCase()))];
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "DefinedTermSet",
      "@id": `${SITE_URL}/glossary`,
      name: "AI governance glossary",
      url: `${SITE_URL}/glossary`,
      inLanguage: "en-ZA",
      publisher: { "@id": `${SITE_URL}/#organization` },
      hasDefinedTerm: terms.map((t) => ({
        "@type": "DefinedTerm",
        "@id": `${SITE_URL}/glossary#${t.id}`,
        name: t.term,
        description: t.definition,
        ...(t.also ? { alternateName: t.also } : {}),
        inDefinedTermSet: `${SITE_URL}/glossary`,
      })),
    },
    breadcrumbLd([{ name: "Home", path: "/" }, { name: "Guides", path: "/guides" }, { name: "Glossary", path: "/glossary" }]),
  ];

  return (
    <div className="aic-page inner glossary">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="opening short">
        <div className="say">
          <Tag><span><Link href="/guides">Guides</Link> / Glossary</span></Tag>
          <div>
            <h1>AI governance, in plain words</h1>
            <p>
              The terms that come up in AI law, standards and board papers, each defined in a sentence
              or two, with a link to where we say more.
            </p>
          </div>
        </div>
      </section>

      <div className="paper">
        <div className="block">
          <nav aria-label="Jump to letter" className="letters">
            {letters.map((l) => <a key={l} href={`#letter-${l}`} className="button">{l}</a>)}
          </nav>
          {letters.map((l) => (
            <section key={l} id={`letter-${l}`} className="letter">
              <h2>{l}</h2>
              <div className="terms">
                {terms.filter((t) => t.term[0].toUpperCase() === l).map((t) => (
                  <Row key={t.id} id={t.id} level={3} title={t.term} aside={t.also && <p className="also">also {t.also.join(", ")}</p>}>
                    <p>
                      {t.definition}
                      {t.link && <> <Link href={t.link.href}>{t.link.label}</Link></>}
                    </p>
                  </Row>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
