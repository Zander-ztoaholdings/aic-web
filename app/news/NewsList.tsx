"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import Tag from "@/app/components/Tag";
import { KIND_LABEL, formatDate, type NewsItem, type NewsKind } from "@/lib/news-shared";

type KindFilter = "all" | NewsKind;

/**
 * The list on /news, /articles and /policy. Every item is a real link (no
 * client-only routing), so crawlers follow them all. Topics are taken from the
 * items, so no filter leads to an empty list; the previous page offered seven
 * hard-coded categories, five of which had nothing in them.
 */
export default function NewsList({ items, initialKind = "all", lockKind = false, unavailable = false }: {
  items: NewsItem[];
  initialKind?: KindFilter;
  lockKind?: boolean;
  unavailable?: boolean;
}) {
  const [kind, setKind] = useState<KindFilter>(initialKind);
  const [topic, setTopic] = useState<string>("All topics");

  // /news?kind=policy from a breadcrumb. Read on the client so the page stays
  // statically cached.
  useEffect(() => {
    if (lockKind) return;
    const k = new URLSearchParams(window.location.search).get("kind");
    if (k === "article" || k === "policy") setKind(k);
  }, [lockKind]);

  const byKind = useMemo(() => items.filter((i) => kind === "all" || i.kind === kind), [items, kind]);
  const topics = useMemo(() => {
    const counts = new Map<string, number>();
    byKind.forEach((i) => counts.set(i.topic, (counts.get(i.topic) ?? 0) + 1));
    return [...counts.entries()].sort((a, b) => b[1] - a[1]);
  }, [byKind]);
  const shown = byKind.filter((i) => topic === "All topics" || i.topic === topic);
  const [lead, ...rest] = shown;

  const counts = { all: items.length, article: items.filter((i) => i.kind === "article").length, policy: items.filter((i) => i.kind === "policy").length };

  return (
    <div>
      {(!lockKind || topics.length > 1) && (
        <div className="filters">
          {!lockKind && (
            <div className="buttons" role="group" aria-label="Kind">
              {(["all", "policy", "article"] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  aria-pressed={kind === k}
                  onClick={() => { setKind(k); setTopic("All topics"); }}
                  className={`button${kind === k ? " solid" : ""}`}
                >
                  {k === "all" ? "Everything" : k === "policy" ? "Policy updates" : "Analysis"} <span>{counts[k]}</span>
                </button>
              ))}
            </div>
          )}
          {topics.length > 1 && (
            <div className="buttons topics" role="group" aria-label="Topic">
              {[["All topics", byKind.length] as [string, number], ...topics].map(([t, n]) => (
                <button key={t} type="button" aria-pressed={topic === t} onClick={() => setTopic(t)} className={`button${topic === t ? " solid" : ""}`}>
                  {t} <span>{n}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {!lead ? (
        <div className="card state">
          <h2>{unavailable ? "We can't load the news right now." : "Nothing published here yet."}</h2>
          <p>
            In the meantime the guides answer the questions we are asked most, and the regulatory map
            shows where AI law stands by country.
          </p>
          <div className="buttons">
            <Link href="/guides" className="button solid">Read the guides</Link>
            <Link href="/regulatory-map" className="button">Open the regulatory map</Link>
          </div>
        </div>
      ) : (
        <>
          <Link href={lead.href} className="card lead">
            <Tag>{KIND_LABEL[lead.kind]}, {lead.topic}</Tag>
            <div>
              <h2>{lead.title}</h2>
              <div>
                {lead.summary && <p>{lead.summary}</p>}
                <p>{[lead.author, formatDate(lead.date)].filter(Boolean).join(", ")}</p>
              </div>
            </div>
          </Link>
          {rest.length > 0 && (
            <div className={rest.length === 2 ? "pair" : "thirds"}>
              {rest.map((i) => (
                <Link key={`${i.kind}:${i.slug}`} href={i.href} className="card item">
                  <Tag>{KIND_LABEL[i.kind]}, {i.topic}</Tag>
                  <h3>{i.title}</h3>
                  {i.summary && <p className="summary">{i.summary}</p>}
                  <p className="when">
                    {[i.author, formatDate(i.date)].filter(Boolean).join(", ")}
                    {i.jurisdictions.length > 0 && ` for ${i.jurisdictions.slice(0, 3).join(", ")}`}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

/** Email sign-up for new posts. Stored on our own database through
 *  /api/subscribers; the reader is told plainly if it did not go through. */
export function NewsSignup() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!email) return;
    setState("sending");
    try {
      const res = await fetch("/api/subscribers", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, source: "news" }) });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  return (
    <section className="block closing" aria-labelledby="signup-title">
      <h2 id="signup-title">Get new updates by email</h2>
      <div>
        <p>
          One email when we publish a policy update or a piece of analysis. No marketing sequence, and
          you can leave with one click. Prefer a feed reader? Use the <a href="/news/feed.xml">RSS feed</a>.
        </p>
        {state === "done" ? (
          <p role="status">Thank you. You are on the list.</p>
        ) : (
          <form onSubmit={submit} className="signup">
            <input
              type="email"
              required
              autoComplete="email"
              aria-label="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.co.za"
            />
            <button type="submit" disabled={state === "sending"} className="button gold">
              {state === "sending" ? "Adding you" : "Sign up"}
            </button>
          </form>
        )}
        {state === "error" && <p role="alert">That did not go through. Please try again, or email us and we will add you.</p>}
      </div>
    </section>
  );
}
