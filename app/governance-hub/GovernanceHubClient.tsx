"use client";

import { useState } from "react";
import Link from "next/link";
import { useHashTarget } from "@/lib/scroll";
import Tag from "@/app/components/Tag";
import "@/app/components/page.css";
import "./rights.css";

const rights = [
  {
    article: "Article I",
    title: "Human Agency",
    scope: "All automated decision systems affecting natural persons",
    obligations: [
      "Every consequential automated decision must be reviewable by a named human",
      "Establish clear override protocols for algorithmic outcomes",
      "Maintain accessible records of human intervention in AI decisions",
      "Ensure human accountability for all high-risk system deployments",
    ],
    exceptions: "Exemptions available for national security systems under verified governmental review.",
  },
  {
    article: "Article II",
    title: "Explanation",
    scope: "Decisions with material impact on individual rights, welfare, or opportunities",
    obligations: [
      "Provide plain-language explanations of any automated outcome",
      "Explain the key factors and data points influencing the decision",
      "Ensure explanations are human-readable and accessible",
      "Offer explanations within a documented, timely timeframe",
    ],
    exceptions: "Proprietary algorithm details may be withheld where trade secrets apply, provided a functional explanation is still offered.",
  },
  {
    article: "Article III",
    title: "Empathy",
    scope: "All communications regarding consequential automated outcomes",
    obligations: [
      "Meet minimum standards of human dignity in all automated notices",
      "Avoid cold, purely algorithmic language in critical communications",
      "Ensure notifications respect the humanity of the recipient",
      "Maintain empathy standards in automated rejections and decisions",
    ],
    exceptions: "Technical system logs and low-level status updates are exempt.",
  },
  {
    article: "Article IV",
    title: "Correction",
    scope: "All high-stakes automated decisions (credit, employment, healthcare, legal)",
    obligations: [
      "Provide a formal right to trigger a human review of any decision",
      "Guarantee human reconsideration of contested algorithmic outcomes",
      "Ensure errors are corrected within a documented timeframe",
      "Maintain logs of all corrections and reconsideration requests",
    ],
    exceptions: "Low-risk routine automated transactions may have simplified review pathways.",
  },
  {
    article: "Article V",
    title: "Truth",
    scope: "All AI-mediated interactions and evaluations",
    obligations: [
      "Inform individuals when they are interacting with an AI system",
      "Disclose AI evaluation prior to the interaction affecting the person",
      "Use clear and unambiguous truth-in-automation disclosures",
      "Maintain audit trails of all transparency disclosures",
    ],
    exceptions: "Fully automated internal technical processes with no human impact are exempt.",
  },
];


export interface PolicyUpdate {
  id: string | number;
  date: string;
  tag: string;
  title: string;
  summary: string;
  /** Empty for rows with no slug set; such an update has no page to link to. */
  slug?: string;
}

interface GovernanceHubClientProps {
  /** null = the CMS could not be reached. [] = reachable, nothing published. */
  initialPolicyUpdates: PolicyUpdate[] | null;
  initialNextCursor: string | null;
}

export default function GovernanceHubClient({
  initialPolicyUpdates,
  initialNextCursor,
}: GovernanceHubClientProps) {
  // Which rights are unfolded on a phone. Wider screens show them all.
  const [opened, setOpened] = useState<string[]>([]);

  // #declaration is linked from the menu. Next resets scroll on navigation,
  // which would lose the section a link asked for.
  useHashTarget();

  const policyUnavailable = initialPolicyUpdates === null;
  const [policyUpdates, setPolicyUpdates] = useState<PolicyUpdate[]>(initialPolicyUpdates ?? []);
  const [nextCursor, setNextCursor] = useState<string | null>(initialNextCursor);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const handleLoadMorePolicies = async () => {
    if (!nextCursor || isLoadingMore) return;
    setIsLoadingMore(true);
    try {
      const res = await fetch(`/api/notion/policy-updates?cursor=${nextCursor}`);
      if (!res.ok) return;
      const data = await res.json();
      setPolicyUpdates(prev => [...prev, ...data.results]);
      setNextCursor(data.nextCursor);
    } catch {
      // The button stays, so they can try again.
    } finally {
      setIsLoadingMore(false);
    }
  };


  return (
    <div className="aic-page inner rights">
      <section id="declaration" className="opening">
        <div className="say">
          <Tag>Governance Hub</Tag>
          <div>
            <h1>The Declaration of Algorithmic Rights</h1>
            <p>
              The five rights AIC certifies against, the regulatory picture we maintain, and the
              policy developments we&apos;re tracking, for researchers, regulators and policymakers.
            </p>
            <div className="buttons">
              <a href="/AIC-Declaration-of-Algorithmic-Rights.pdf" download className="button gold">Download PDF</a>
              <Link href="/regulatory-map" className="button">Open the Regulatory Map</Link>
            </div>
          </div>
        </div>
        <ol className="five">
          {rights.map((r) => (
            <li key={r.title}>
              <a href={`#${r.title.toLowerCase().replace(" ", "-")}`} onClick={() => setOpened((o) => [...o, r.title])}>
                <span>{r.article}</span>
                {r.title}
              </a>
            </li>
          ))}
        </ol>
      </section>

      <div className="paper">
        <section className="block" aria-labelledby="rights-title">
          <div className="intro">
            <h2 id="rights-title">Five rights for every person</h2>
            <p>
              The Declaration of Algorithmic Rights establishes five fundamental entitlements for
              every person interacting with automated systems. These rights form the cornerstone of
              all AIC certification assessments.
            </p>
          </div>
          {rights.map((r) => {
            const open = opened.includes(r.title);
            return (
              <article key={r.title} id={r.title.toLowerCase().replace(" ", "-")} className={`right-row${open ? " open" : ""}`}>
                <div className="name">
                  <Tag>{r.article}</Tag>
                  <h3>{r.title}</h3>
                  <button
                    type="button"
                    className="fold"
                    aria-label={r.title}
                    aria-expanded={open}
                    onClick={() => setOpened((o) => (open ? o.filter((t) => t !== r.title) : [...o, r.title]))}
                  />
                </div>
                <dl className="facts">
                  <div className="wide">
                    <dt>Scope of application</dt>
                    <dd>{r.scope}</dd>
                  </div>
                  <div className="wide">
                    <dt>Compliance obligations</dt>
                    <dd>
                      <ul>
                        {r.obligations.map((o) => <li key={o}>{o}</li>)}
                      </ul>
                    </dd>
                  </div>
                  <div className="wide">
                    <dt>Recognised exceptions</dt>
                    <dd>{r.exceptions}</dd>
                  </div>
                </dl>
              </article>
            );
          })}
        </section>

        <section id="policy-updates" className="block" aria-labelledby="policy-title">
          <div className="intro">
            <h2 id="policy-title">Policy updates</h2>
            <div>
              <Link href="/policy" className="button">All updates</Link>
            </div>
          </div>

          {policyUpdates.length === 0 && (
            <div className="card state">
              <h3>
                {policyUnavailable ? "We can't load policy updates right now." : "No policy updates published yet."}
              </h3>
              <p>
                When we publish a regulatory development, it will appear here with its source. In
                the meantime, the <Link href="/regulatory-map">regulatory map</Link> covers where AI
                regulation currently stands by jurisdiction.
              </p>
            </div>
          )}

          <div className="updates">
            {policyUpdates.map((update) => {
              const body = (
                <>
                  <Tag>{[update.tag, update.date].filter(Boolean).join(", ")}</Tag>
                  <div>
                    <h3>{update.title}</h3>
                    <p>{update.summary}</p>
                  </div>
                </>
              );
              return update.slug ? (
                <Link key={update.id} href={`/policy/${update.slug}`} className="card">{body}</Link>
              ) : (
                <div key={update.id} className="card">{body}</div>
              );
            })}
          </div>

          {nextCursor && (
            <div className="buttons">
              <button type="button" onClick={handleLoadMorePolicies} disabled={isLoadingMore} className="button">
                {isLoadingMore ? "Loading..." : "Load more policy updates"}
              </button>
            </div>
          )}
        </section>

        <section id="standards-map" className="block closing" aria-labelledby="map-title">
          <h2 id="map-title">AI Regulatory Map</h2>
          <div>
            <p>
              An interactive, country-by-country view of AI-relevant regulation, built from verified
              public sources. Click any mapped country for its framework, authority, status, and a
              draft compliance-measures download.
            </p>
            <div className="buttons">
              <Link href="/regulatory-map" className="button gold">Open the Regulatory Map</Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
