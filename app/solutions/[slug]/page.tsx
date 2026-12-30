import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Row from "@/app/components/Row";
import Tag from "@/app/components/Tag";
import { pageMetadata, SITE_URL, breadcrumbLd } from "@/lib/seo";
import { SOLUTIONS, SOLUTION_BY_SLUG } from "@/app/data/solutions";
import { ProductOpening, Questions } from "@/app/platform/parts";
import "../solutions.css";

export const dynamicParams = false;
export function generateStaticParams() { return SOLUTIONS.map((s) => ({ slug: s.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = SOLUTION_BY_SLUG[slug];
  return s ? pageMetadata({ path: `/solutions/${slug}`, title: s.seoTitle, description: s.description, cardTitle: s.h1, cardKicker: s.name }) : {};
}

/** "Heads of HR" becomes "heads of HR"; "HR technology" stays as it is. */
const midSentence = (a: string) => (/^[A-Z][a-z]/.test(a) ? a[0].toLowerCase() + a.slice(1) : a);

/**
 * One page per industry: the product doing the industry's work, who it is
 * for, where AI decides and what goes wrong, the moment someone asks who
 * answered for a decision, the rules and what each asks of you, what the
 * platform gives you, and questions.
 */
export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = SOLUTION_BY_SLUG[slug];
  if (!s) notFound();
  const others = SOLUTIONS.filter((x) => x.slug !== slug);

  const ld = [
    { "@context": "https://schema.org", "@type": "WebPage", name: s.h1, description: s.description, url: `${SITE_URL}/solutions/${slug}`, about: s.name, audience: s.audience.map((a) => ({ "@type": "Audience", audienceType: a })), publisher: { "@id": `${SITE_URL}/#organization` } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    breadcrumbLd([{ name: "Home", path: "/" }, { name: "Solutions", path: "/solutions" }, { name: s.name, path: `/solutions/${slug}` }]),
  ];

  return (
    <div className="aic-page inner solutions">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <ProductOpening
        name={s.status ? `${s.name}: ${s.status.label.toLowerCase()} in ${s.status.note}` : s.name}
        within={{ href: "/solutions", label: "Solutions" }}
        title={s.h1}
        lede={s.lede}
        scene={s.scene}
        buttons={
          <div className="buttons">
            <Link href={s.cta.href} className="button gold">{s.cta.label}</Link>
            <Link href="/aware" className="button">Check where you stand, free</Link>
          </div>
        }
      />

      <div className="paper">
        <section className="block" aria-labelledby="decides-title">
          <div className="intro">
            <h2 id="decides-title">Where AI decides, and what goes wrong</h2>
            <p>For {s.audience.map(midSentence).join(", ")}.</p>
          </div>
          <ul className="halves">
            {s.decisions.map((d) => (
              <li key={d.title} className="card decision">
                <Tag>Decides about: {d.affects}</Tag>
                <h3>{d.title}</h3>
                <p>{d.risk}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="block" aria-labelledby="moment-title">
          <div className="intro">
            <h2 id="moment-title">{s.scenario.title}</h2>
            <p>{s.scenario.intro}</p>
          </div>
          <ol className="steps four">
            {s.scenario.steps.map((st, i) => (
              <li key={st.title} className="card">
                <Tag>Step {i + 1}</Tag>
                <div>
                  <h3>{st.title}</h3>
                  <p>{st.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="block" aria-labelledby="rules-title">
          <div className="intro">
            <h2 id="rules-title">Rules that already apply</h2>
            <p>A summary, not legal advice about your organisation.</p>
          </div>
          <div className="terms">
            {s.rules.map((r) => (
              <Row key={r.name} level={3} title={r.name}>
                <p>
                  {r.text}
                  {r.href && <> <Link href={r.href}>Read the guide</Link></>}
                </p>
                <p><strong>What it asks of you:</strong> {r.asks}</p>
              </Row>
            ))}
          </div>
        </section>

        <section className="block" aria-labelledby="gives-title">
          <div className="intro">
            <h2 id="gives-title">What the platform gives you</h2>
          </div>
          <div className="halves">
            {s.platform.map((p) => (
              <Link key={p.title} href={p.href} className="card">
                <span className="words">
                  <strong>{p.title}</strong>
                  <span>{p.text}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <Questions items={s.faqs} />

        {s.extra && (
          <section className="block closing" aria-labelledby="extra-title">
            <h2 id="extra-title">{s.extra.title}</h2>
            <div>
              <p>{s.extra.text}</p>
              <div className="buttons">
                <Link href={s.extra.href} className="button gold">{s.extra.label}</Link>
              </div>
            </div>
          </section>
        )}

        <section className="block" aria-labelledby="others-title">
          <div className="intro">
            <h2 id="others-title">Other industries</h2>
          </div>
          <div className="others">
            {others.map((o) => (
              <Link key={o.slug} href={`/solutions/${o.slug}`} className="card">
                <span className="words">
                  <strong>{o.name}</strong>
                  <span>{o.short}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
