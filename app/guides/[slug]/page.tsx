import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMetadata, SITE_URL, SITE_NAME, breadcrumbLd } from "@/lib/seo";
import { GUIDES, GUIDE_BY_SLUG, guideText, type GuideBlock } from "@/app/data/guides";
import ReadingPage from "@/app/components/ReadingPage";
import Row from "@/app/components/Row";
import { formatDate } from "@/lib/news-shared";

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const g = GUIDE_BY_SLUG[slug];
  if (!g) return {};
  const base = pageMetadata({ path: `/guides/${slug}`, title: g.seoTitle, description: g.description, cardTitle: g.title, cardKicker: "Guide", type: "article", publishedAt: g.updated });
  return {
    ...base,
    keywords: g.keywords,
    authors: [{ name: "Zander Wilken", url: `${SITE_URL}/about` }],
    openGraph: { ...base.openGraph, type: "article", modifiedTime: g.updated, authors: ["Zander Wilken"], section: "Guides" },
  };
}

function Block({ b }: { b: GuideBlock }) {
  switch (b.kind) {
    case "h2": return <h2 id={b.id}>{b.text}</h2>;
    case "p": return <p>{b.text}</p>;
    case "list": return <ul>{b.items.map((i) => <li key={i}>{i}</li>)}</ul>;
    case "steps":
      return (
        <ol className="numbered">
          {b.items.map((s) => <li key={s.title}><span><strong>{s.title}</strong>{s.text}</span></li>)}
        </ol>
      );
    case "note": return <p className="note">{b.text}</p>;
    case "quote": return <blockquote><p>{b.text}</p><footer>{b.cite}</footer></blockquote>;
  }
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = GUIDE_BY_SLUG[slug];
  if (!g) notFound();

  const url = `${SITE_URL}/guides/${slug}`;
  const toc = g.body.filter((b): b is Extract<GuideBlock, { kind: "h2" }> => b.kind === "h2");
  const related = g.related.map((s) => GUIDE_BY_SLUG[s]).filter(Boolean);

  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "@id": `${url}#article`,
      headline: g.title,
      description: g.description,
      image: `${SITE_URL}/og?title=${encodeURIComponent(g.title)}&kicker=Guide`,
      datePublished: g.updated,
      dateModified: g.updated,
      inLanguage: "en-ZA",
      keywords: g.keywords.join(", "),
      wordCount: guideText(g).split(/\s+/).length,
      timeRequired: `PT${g.readMinutes}M`,
      author: { "@type": "Person", name: "Zander Wilken", url: `${SITE_URL}/about`, jobTitle: "Co-founder and Chief Executive Officer", worksFor: { "@id": `${SITE_URL}/#organization` } },
      publisher: { "@id": `${SITE_URL}/#organization` },
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      citation: g.sources.map((s) => ({ "@type": "CreativeWork", name: s.label, url: s.url })),
      about: { "@type": "Thing", name: g.question },
      speakable: { "@type": "SpeakableSpecification", cssSelector: ["#answer"] },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [{ q: g.question, a: g.answer }, ...g.faq].map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    breadcrumbLd([{ name: "Home", path: "/" }, { name: "Guides", path: "/guides" }, { name: g.title, path: `/guides/${slug}` }]),
  ];

  return (
    <ReadingPage
      ld={ld}
      within={{ href: "/guides", label: "Guides" }}
      title={g.title}
      byline={
        <>
          <Link href="/about">Zander Wilken</Link>, AIC. Checked against its sources on{" "}
          <time dateTime={g.updated}>{formatDate(g.updated)}</time>, {g.readMinutes} minute read
        </>
      }
      toc={[
        { id: "answer", text: "The short answer" },
        ...toc,
        ...(g.faq.length > 0 ? [{ id: "faq", text: "Questions people also ask" }] : []),
        { id: "sources", text: "Sources" },
      ]}
      related={{
        title: "Related guides",
        all: { href: "/guides", label: "All guides" },
        items: related.map((r) => ({ href: `/guides/${r.slug}`, title: r.title, note: `${r.readMinutes} minute read` })),
      }}
      aware={{
        title: "Check your own organisation",
        text: "AIC Aware is a free self-assessment against the AIC standard. It takes about ten minutes and shows where accountability for automated decisions is missing.",
        also: { href: "/standard", label: "Read the standard" },
      }}
    >
      <section id="answer" aria-label="The short answer" className="answer">
        <h2>{g.question}</h2>
        <p>{g.answer}</p>
      </section>

      <div className="aic-prose">
        {g.body.map((b, i) => <Block key={i} b={b} />)}
      </div>

      {g.faq.length > 0 && (
        <section className="below" aria-labelledby="faq">
          <h2 id="faq">Questions people also ask</h2>
          <div className="terms">
            {g.faq.map((f) => (
              <Row key={f.q} level={3} title={f.q}>
                <p>{f.a}</p>
              </Row>
            ))}
          </div>
        </section>
      )}

      <section className="below" aria-labelledby="sources">
        <h2 id="sources">Sources</h2>
        <ol className="sources">
          {g.sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener">{s.label}</a></li>
          ))}
        </ol>
        <p className="note">
          This guide explains the law and standards in general terms. It is not legal advice about your
          organisation. {SITE_NAME} is a certification body and does not consult on the systems it
          certifies.
        </p>
      </section>
    </ReadingPage>
  );
}
