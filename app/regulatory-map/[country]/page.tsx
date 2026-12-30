import type { Metadata } from "next";
import { pageMetadata, breadcrumbLd } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import Tag from "@/app/components/Tag";
import { shortDate } from "@/lib/dates";
import {
  allJurisdictions,
  inSentence,
  jurisdictionBySlug,
  countriesForJurisdictions,
} from "@/app/data/regulatory-data";
import { getPolicyUpdates } from "@/lib/notion";
import JurisdictionRecord from "@/app/components/JurisdictionRecord";

/**
 * A jurisdiction's own page.
 *
 * WHY THIS EXISTS, given the side panel already showed all of this.
 *
 * The brief that prompted it assumed the panel was a thin summary and that a
 * country page would add depth. Reading the code, the opposite was true: the
 * panel already rendered the entire record: status, framework, authority,
 * summary, obligations, key dates, enforcement, sources, updates and the PDF.
 * There was no further depth to reveal, because there is no further data.
 *
 * So this page is not built for depth. It is built for distribution. A social
 * campaign cannot point at a country, it can only point at a world map that
 * opens on the Atlantic. Every jurisdiction now has a URL that can be posted,
 * indexed, linked and cited, which is the actual bottleneck.
 *
 * The honest consequence is that the panel should get lighter rather than this
 * page heavier: the panel answers "where does this country stand", and this
 * page is the record.
 *
 * What it deliberately does NOT do is manufacture the sector views, use-case
 * views and control mappings the brief also described. Those are research, not
 * markup. Eighteen of the twenty-eight jurisdictions here have no depth
 * recorded at all, and inventing it for a page about regulatory honesty would
 * be self-refuting. Where depth is missing this page says so.
 */

const SITE = "https://aiccertified.cloud";


/** What a status means for someone deciding whether to act. Plain English. */
const STATUS_MEANING: Record<string, string> = {
  "In force": "Obligations apply now. Non-compliance is actionable today.",
  "Enacted, phasing in":
    "Law is passed and dates are fixed. Some duties already bite; others have a known deadline.",
  "Proposed / draft legislation":
    "Nothing binding yet. The direction is visible enough to design against, but the text can still change.",
  "Voluntary framework":
    "No legal duty. Adoption is a commercial and reputational choice rather than a compliance one.",
  "Guidance only":
    "A regulator has stated expectations without binding force. Often a preview of what becomes law.",
  "No dedicated AI law identified":
    "No AI-specific instrument found. General law (data protection, consumer, sectoral) still applies.",
};

export const revalidate = 300;

export function generateStaticParams() {
  return allJurisdictions().map((c) => ({ country: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string }>;
}): Promise<Metadata> {
  const { country } = await params;
  const j = jurisdictionBySlug(country);
  if (!j) return {};

  const description = `${j.status}: ${j.framework}, administered by ${j.authority}. What it requires, checked ${shortDate(j.verifiedAt)}, and how AIC's frameworks apply.`;
  return pageMetadata({
    path: `/regulatory-map/${j.slug}`,
    title: `AI regulation in ${inSentence(j.name)}: what the law requires`,
    description: description.length > 160 ? `${j.status}: ${j.framework}. What it requires, checked ${shortDate(j.verifiedAt)}, and how AIC's frameworks apply in ${inSentence(j.name)}.`.slice(0, 160) : description,
    cardTitle: `AI regulation in ${inSentence(j.name)}`,
    cardKicker: `${j.status}, checked ${shortDate(j.verifiedAt)}`,
    type: "article",
    publishedAt: new Date(j.verifiedAt).toISOString(),
  });
}

export default async function JurisdictionPage({
  params,
}: {
  params: Promise<{ country: string }>;
}) {
  const { country } = await params;
  const j = jurisdictionBySlug(country);
  if (!j) notFound();

  // Updates that name this jurisdiction, newest first.
  const data = await getPolicyUpdates(100);
  const updates = (data?.results ?? [])
    .filter(
      (u) => u.slug && countriesForJurisdictions(u.jurisdictions).includes(j.id)
    )
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 6);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `AI regulation in ${inSentence(j.name)}`,
    description: j.summary,
    dateModified: j.verifiedAt,
    isPartOf: { "@type": "WebSite", name: "AI Integrity Certification", url: SITE },
    publisher: { "@type": "Organization", name: "AI Integrity Certification", url: SITE },
    about: { "@type": "Legislation", name: j.framework, legislationJurisdiction: j.name },
    mainEntityOfPage: `${SITE}/regulatory-map/${j.slug}`,
  };

  return (
    <div className="aic-page inner">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Regulatory map", path: "/regulatory-map" },
            { name: j.name, path: `/regulatory-map/${j.slug}` },
          ])),
        }}
      />

      <section className="opening short">
        <div className="say">
          <Tag>
            <span><Link href="/regulatory-map">Regulatory map</Link> / {j.region}</span>
          </Tag>
          <div>
            <h1>AI regulation in {inSentence(j.name)}</h1>
            <div>
              <div className="standing"><span className="status">{j.status}</span></div>
              <p>{STATUS_MEANING[j.status]}</p>
              {/* Back to the map AND to this country on it. A shared link lands
                  here, and this page has no map on it. */}
              <div className="buttons">
                <Link href={`/regulatory-map?j=${j.slug}`} className="button">See it on the map</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="paper">
        <section className="block offer first plain" aria-labelledby="brief-title">
          <h2 id="brief-title">In brief</h2>
          <div>
            <p>{j.summary}</p>
            {/* This page is what a shared link opens, so most readers never
                see the map's copy of the draft notice. */}
            <p className="small">
              Draft one of AIC&apos;s regulatory map, checked {shortDate(j.verifiedAt)}. Orientation, not
              legal advice. <Link href="/contact">Tell us what is wrong or missing</Link>.
            </p>
          </div>
        </section>

        <JurisdictionRecord j={j} updates={updates} />

        <p className="block note">
          This page is built from public sources and does not establish that any organisation complies
          with {inSentence(j.name)}&apos;s requirements. AIC certifies governance against its own published
          standard, which is a different question from legal compliance, and neither substitutes for
          the other.
        </p>
      </div>
    </div>
  );
}
