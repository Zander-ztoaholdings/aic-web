import type { ReactNode } from "react";
import Link from "next/link";
import Tag from "./Tag";
import "./page.css";
import "./reading.css";

/**
 * One page for anything long to read: articles, policy updates and guides. The
 * headline first, who wrote it and when, the text, the sections beside it, then
 * AIC Aware and related reading.
 */
export default function ReadingPage({ ld, within, title, summary, byline, toc, related, aware, children }: {
  ld: object[];
  /** The list this page belongs to, and what it is about. */
  within: { href: string; label: string; topic?: string };
  title: string;
  summary?: string;
  byline: ReactNode;
  toc: { id: string; text: string }[];
  related: { title: string; all: { href: string; label: string }; items: { href: string; title: string; note?: string }[] };
  aware: { title: string; text: string; also: { href: string; label: string } };
  children: ReactNode;
}) {
  return (
    <div className="aic-page inner reading">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <header className="opening short">
        <div className="say">
          <Tag>
            <span>
              <Link href={within.href}>{within.label}</Link>
              {within.topic && ` / ${within.topic}`}
            </span>
          </Tag>
          <div>
            <h1>{title}</h1>
            <div>
              {summary && <p>{summary}</p>}
              <p className="byline">{byline}</p>
            </div>
          </div>
        </div>
      </header>

      <div className="paper">
        <div className="block text">
          {toc.length >= 2 && (
            <details className="contents">
              <summary>On this page</summary>
              <Contents toc={toc} />
            </details>
          )}
          <aside>
            {toc.length >= 2 && (
              <nav aria-label="On this page">
                <h2>On this page</h2>
                <Contents toc={toc} />
              </nav>
            )}
          </aside>
          <article>{children}</article>
        </div>

        <section className="block closing" aria-labelledby="aware-title">
          <h2 id="aware-title">{aware.title}</h2>
          <div>
            <p>{aware.text}</p>
            <div className="buttons">
              <Link href="/aware" className="button gold">Start AIC Aware</Link>
              <Link href={aware.also.href} className="button">{aware.also.label}</Link>
            </div>
          </div>
        </section>

        {related.items.length > 0 && (
          <nav className="block" aria-labelledby="related-title">
            <div className="intro">
              <h2 id="related-title">{related.title}</h2>
              <p><Link href={related.all.href}>{related.all.label}</Link></p>
            </div>
            <div className="thirds">
              {related.items.map((r) => (
                <Link key={r.href} href={r.href} className="card">
                  <span className="words">
                    <strong>{r.title}</strong>
                    {r.note && <span>{r.note}</span>}
                  </span>
                </Link>
              ))}
            </div>
          </nav>
        )}
      </div>
    </div>
  );
}

function Contents({ toc }: { toc: { id: string; text: string }[] }) {
  return (
    <ol>
      {toc.map((h) => <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>)}
    </ol>
  );
}
