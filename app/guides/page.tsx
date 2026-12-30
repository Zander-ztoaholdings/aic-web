import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata, SITE_URL, breadcrumbLd } from "@/lib/seo";
import { GUIDES } from "@/app/data/guides";
import Tag from "@/app/components/Tag";
import "@/app/components/page.css";
import "@/app/news/news.css";
import { formatDate } from "@/lib/news-shared";

export const metadata: Metadata = pageMetadata({
  path: "/guides",
  title: "AI governance guides for South African organisations",
  description: "Plain-language guides to POPIA section 71, King V and AI, the EU AI Act, ISO/IEC 42001 and AI governance in South Africa, each with its sources.",
  cardTitle: "AI governance guides, with the sources",
  cardKicker: "Guides",
});

export default function GuidesIndex() {
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "AI governance guides",
      url: `${SITE_URL}/guides`,
      inLanguage: "en-ZA",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@type": "ItemList", itemListElement: GUIDES.map((g, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE_URL}/guides/${g.slug}`, name: g.title })) },
    },
    breadcrumbLd([{ name: "Home", path: "/" }, { name: "Guides", path: "/guides" }]),
  ];

  return (
    <div className="aic-page inner news">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="opening short">
        <div className="say">
          <Tag>Guides</Tag>
          <div>
            <h1>The questions we are asked most, answered in full</h1>
            <p>
              What South African law asks of automated decisions, what boards must now oversee, and how
              the international standards fit. Each guide answers its question in the first paragraph
              and lists every source it relies on.
            </p>
          </div>
        </div>
      </section>

      <div className="paper">
        <div className="block thirds">
          {GUIDES.map((g) => (
            <Link key={g.slug} href={`/guides/${g.slug}`} className="card item">
              <Tag>{g.readMinutes} minute read</Tag>
              <h2>{g.title}</h2>
              <p className="summary">{g.description}</p>
              <p className="when">Checked {formatDate(g.updated)}</p>
            </Link>
          ))}
        </div>

        <nav className="block" aria-labelledby="more-title">
          <div className="intro">
            <h2 id="more-title">Read further</h2>
          </div>
          <div className="pair">
            <Link href="/glossary" className="card">
              <span className="words">
                <strong>Glossary</strong>
                <span>The terms used in AI governance, from automated decision to conformity assessment, defined in a sentence or two.</span>
              </span>
            </Link>
            <Link href="/news" className="card">
              <span className="words">
                <strong>News and policy updates</strong>
                <span>What has changed recently in AI regulation, each development with its primary source.</span>
              </span>
            </Link>
          </div>
        </nav>
      </div>
    </div>
  );
}
