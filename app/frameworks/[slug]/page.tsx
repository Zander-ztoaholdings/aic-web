import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import Row from "@/app/components/Row";
import Tag from "@/app/components/Tag";
import { shortDate } from "@/lib/dates";
import "@/app/components/page.css";
import "@/app/components/record.css";
import "../frameworks.css";
import { frameworks, frameworksReviewedAt } from "@/app/data/frameworks-data";

export function generateStaticParams() {
  return frameworks.map((fw) => ({ slug: fw.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const fw = frameworks.find((f) => f.slug === slug);
  if (!fw) return { title: "Framework not found" };
  const first = fw.intro.split(/(?<=\.)\s/)[0];
  return pageMetadata({
    path: `/frameworks/${fw.slug}`,
    title: `AI in ${fw.industry.replace(" / ", " and ")}: ${fw.standardName.split(/,| \/ /)[0]}`,
    description: first.length > 158 ? `${fw.title}. How AIC maps AI against ${fw.standardName}, and where the analogy stops.` : first,
    cardTitle: fw.title,
    cardKicker: fw.industry,
  });
}

export default async function FrameworkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const fw = frameworks.find((f) => f.slug === slug);
  if (!fw) notFound();

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://aiccertified.cloud",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Frameworks",
        item: "https://aiccertified.cloud/frameworks",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: fw.industry,
        item: `https://aiccertified.cloud/frameworks/${fw.slug}`,
      },
    ],
  };

  // The opening carries the first sentence; the rest leads the section below.
  const [first, ...rest] = fw.intro.split(/(?<=\.)\s/);

  return (
    <div className="aic-page inner">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <section className="opening framework">
        <div className="say">
          <Tag>
            <span><Link href="/frameworks">Frameworks</Link> / {fw.industry}</span>
          </Tag>
          <div>
            <h1>{fw.title}</h1>
            <p>{first}</p>
          </div>
        </div>
        <dl className="basis">
          <div>
            <dt>Reference standard</dt>
            <dd>{fw.standardName}</dd>
            <dd className="soft">{fw.standardBodies}</dd>
          </div>
          <div>
            <dt>How it rates</dt>
            <dd>{fw.ratingScale}</dd>
            <dd className="soft">{fw.ratingScaleDetail}</dd>
          </div>
        </dl>
      </section>

      <div className="paper">
        <section className="block offer first plain" aria-labelledby="maps-title">
          <h2 id="maps-title">What AIC maps, and against what</h2>
          <div>
            <p>{rest.join(" ")}</p>
            <p>{fw.positioning}</p>
          </div>
        </section>

        <section className="block" aria-labelledby="translation-title">
          <div className="intro">
            <h2 id="translation-title">The established concept, and its AI equivalent</h2>
          </div>
          <div className="terms">
            {fw.translations.map((t) => (
              <Row key={t.established} level={3} title={t.established} aside={<p className="under">{t.aiEquivalent}</p>}>
                <p>{t.note}</p>
              </Row>
            ))}
          </div>
        </section>

        <section className="block" aria-labelledby="measures-title">
          <div className="intro">
            <h2 id="measures-title">The safety measures a subject demonstrates</h2>
          </div>
          <ol className="steps">
            {fw.safetyMeasures.map((m, i) => (
              <li key={m.title} className="card">
                <Tag>{String(i + 1).padStart(2, "0")}</Tag>
                <div>
                  <h3>{m.title}</h3>
                  <p>{m.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="block terms" aria-label="Limits and sources">
          <Row title="Where this mapping has limits">
            <p>{fw.gapWarning}</p>
          </Row>
          <Row title="The standards themselves">
            <ul>
              {fw.externalLinks.map((l) => (
                <li key={l.url}>
                  <a href={l.url} target="_blank" rel="noopener noreferrer">{l.label}</a>
                </li>
              ))}
            </ul>
            <p>Reviewed {shortDate(frameworksReviewedAt)}.</p>
          </Row>
        </section>

        <section className="block closing" aria-labelledby="closing-title">
          <h2 id="closing-title">How does this apply to your organisation?</h2>
          <div>
            <p>Talk it through with us.</p>
            <div className="buttons">
              <Link href="/contact" className="button gold">Contact us</Link>
              <Link href="/regulatory-map" className="button">See the law in your country</Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
