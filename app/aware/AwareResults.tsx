"use client";

import { useState } from "react";
import Link from "next/link";
import type { AssessmentResult } from "@/lib/scoring";
import type { AwareAnalysis } from "@/lib/aware-analysis";
import { requirements, RIGHTS, TIER_MEANING, type RightCode } from "@/app/data/requirements-data";
import { categoryMeta, type Category } from "@/app/data/questions";
import Tag from "@/app/components/Tag";

// Inlined at build. Falls back to production so a missing variable sends
// people to the real platform, never to a dead link.
const PLATFORM_URL = (process.env.NEXT_PUBLIC_PLATFORM_URL || "https://app.aiccertified.cloud").replace(/\/+$/, "");

const CATEGORY_LABEL: Record<Category, string> = {
  USAGE: "AI Usage Context",
  OVERSIGHT: "Human Oversight",
  TRANSPARENCY: "Transparency",
  INFRASTRUCTURE: "Infrastructure & Compliance",
};

export default function AwareResults({
  result,
  analysis,
  organisation,
  onDownload,
}: {
  result: AssessmentResult;
  analysis: AwareAnalysis;
  organisation: string;
  onDownload: () => void;
}) {
  const { indication, gaps, applicableCount, gapsByRight, flagshipGaps, consistent } = analysis;
  const signupUrl = `${PLATFORM_URL}/signup?intent=aware${
    organisation ? `&organisation=${encodeURIComponent(organisation)}` : ""
  }`;

  // On a phone the detail is folded away until it is tapped: findings under
  // their right, evidence under its finding, and the two background sections
  // under their headings. Wider screens show it all, whatever is in here.
  const [opened, setOpened] = useState<string[]>([]);
  const isOpen = (key: string) => opened.includes(key);
  const toggle = (key: string) =>
    setOpened((o) => (o.includes(key) ? o.filter((k) => k !== key) : [...o, key]));
  const fold = (key: string, label: string) => (
    <button type="button" className="fold" aria-label={label} aria-expanded={isOpen(key)} onClick={() => toggle(key)} />
  );

  const rightsWithGaps = (Object.keys(gapsByRight) as RightCode[]).filter(
    (r) => gapsByRight[r] > 0
  );

  return (
    <>
      <section className="opening step">
        <div className="say">
          <Tag>Self-declared result</Tag>
          <div>
            <h1 tabIndex={-1}>{result.tier.title}</h1>
            <p>{result.tier.desc}</p>
            <div className="buttons">
              <button type="button" onClick={onDownload} className="button gold">Download the full report</button>
              <Link href="/contact" className="button">Talk to us about closing these gaps</Link>
            </div>
          </div>
        </div>
        <dl className="numbers-in-brief">
          <div>
            <dt>Score out of 100</dt>
            <dd>{result.integrityScore}</dd>
          </div>
          <div>
            <dt>Indicated Division</dt>
            <dd>{indication.division}</dd>
          </div>
          <div>
            <dt>Requirements that apply</dt>
            <dd>{applicableCount}</dd>
          </div>
          <div>
            <dt>Likely findings</dt>
            <dd>{gaps.length}</dd>
          </div>
        </dl>
      </section>

      <div className="paper">
        <section className="block offer first plain" aria-labelledby="number-title">
          <h2 id="number-title">This number is not comparable to a certification score</h2>
          <div>
            <p>
              The certified scale is computed from evidence weighted across {requirements.length}{" "}
              requirements; this one is computed from your own answers about yourself. They are
              different instruments measuring different things, and putting them on one axis would be
              the exact confusion AIC Aware exists to remove.
            </p>
          </div>
        </section>

        <section className="block" aria-labelledby="division-title">
          <div className="intro">
            <div>
              <Tag>Where you would be assessed</Tag>
              <h2 id="division-title">Division {indication.division}, {indication.name}</h2>
            </div>
            <p>{indication.rationale}</p>
          </div>
          <div className="pair">
            {indication.caveat && (
              <div className="card">
                <p>{indication.caveat}</p>
              </div>
            )}
            <div className="card">
              <p>
                {applicableCount} of the {requirements.length} published requirements apply at this
                Division. <Link href="/standard">Read them</Link>
              </p>
              <p className="soft">
                Indicative. The Division is confirmed at audit against your actual system inventory,
                not from five multiple-choice answers about it.
              </p>
            </div>
          </div>
        </section>

        <section className="block" aria-labelledby="category-title">
          <div className="intro">
            <h2 id="category-title">Category breakdown</h2>
          </div>
          <ul className="fours scores">
            {categoryMeta.map((cat) => {
              const score = result.categoryScores[cat.key]?.score ?? 0;
              return (
                <li key={cat.key} className="card">
                  <Tag>{Math.round(cat.weight * 100)}% weight</Tag>
                  <div>
                    <p className="figure">{score}%</p>
                    <h3>{CATEGORY_LABEL[cat.key]}</h3>
                    <span className="bar" aria-hidden="true"><i style={{ width: `${score}%` }} /></span>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="block" aria-labelledby="gaps-title">
          <div className="intro">
            <div>
              <Tag>Gap register</Tag>
              <h2 id="gaps-title">
                {gaps.length === 0
                  ? "Your answers raised no requirement-level gaps"
                  : `Your answers indicate likely findings against ${gaps.length} requirement${gaps.length === 1 ? "" : "s"}`}
              </h2>
            </div>
            <p>
              {gaps.length === 0
                ? "Nothing in your answers points at a specific requirement failing. That is a good starting position and it is not a pass. Every answer here is your own account of your own controls, and an audit tests the controls rather than the account."
                : `These are real requirement codes from the published standard, filtered to the ones that apply at Division ${indication.division}. Each is raised because of a specific answer you gave, and each shows the evidence an assessor would ask for.`}
            </p>
          </div>

          {gaps.length > 0 && (
            <div className="in-full">
              <div className="right">
                <ul className="by-right">
                  {rightsWithGaps.map((code) => (
                    <li key={code}>
                      {RIGHTS[code].name}
                      <span>{gapsByRight[code]}</span>
                    </li>
                  ))}
                </ul>
                {flagshipGaps.length > 0 && (
                  <div className="card flagship">
                    <h3>
                      {flagshipGaps.length} of these{" "}
                      {flagshipGaps.length === 1 ? "is a flagship requirement" : "are flagship requirements"}
                    </h3>
                    <p>
                      Flagship requirements are the ones that test whether a control is real rather
                      than merely present, and they are the hardest to satisfy retroactively. They
                      are where remediation takes months rather than weeks, so they are worth
                      starting on first.
                    </p>
                  </div>
                )}
              </div>
              <div>
                {rightsWithGaps.map((code) => {
                  const own = gaps.filter((g) => g.requirement.right === code);
                  const flagships = own.filter((g) => g.requirement.flagship).length;
                  const open = isOpen(code);
                  return (
                    <div key={code} className={`findings${open ? " open" : ""}`}>
                      <button type="button" aria-expanded={open} aria-controls={`findings-${code}`} onClick={() => toggle(code)}>
                        <span>
                          {RIGHTS[code].name}
                          {flagships > 0 && <small>{flagships} flagship</small>}
                        </span>
                        <b>{own.length}</b>
                      </button>
                      <ol id={`findings-${code}`}>
                        {own.map(({ requirement: r, triggeredBy }) => (
                          <li key={r.code} className={isOpen(r.code) ? "open" : undefined}>
                            <span className="code">{r.code}</span>
                            <div>
                              <p>{r.text}</p>
                              <p className="soft">Evidence required: {r.evidence}</p>
                              <p className="soft">Raised by: {triggeredBy.join(" ")}</p>
                              <p className="labels">
                                <span><b className={`tier-${r.tier}`} aria-hidden="true" />Evidence tier {r.tier}, {TIER_MEANING[r.tier].label}</span>
                                <span className="name">{RIGHTS[r.right].name}</span>
                                {r.flagship && <span className="is-flagship"><i aria-hidden="true" />Flagship</span>}
                              </p>
                            </div>
                            {fold(r.code, `Evidence for ${r.code}`)}
                          </li>
                        ))}
                      </ol>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>

        {consistent.length > 0 && (
          <section className={`block folds${isOpen("consistent") ? " open" : ""}`} aria-labelledby="consistent-title">
            <div className="intro">
              <h2 id="consistent-title">Answers consistent with</h2>
              {fold("consistent", "Answers consistent with")}
              <p>
                Your answers are consistent with {consistent.length} further requirement
                {consistent.length === 1 ? "" : "s"} being met. Consistent is not passed. These are
                the ones where an audit would be looking for the evidence to confirm what you have
                said, and where you are most likely to already have it.
              </p>
            </div>
            <ul className="codes">
              {consistent.map(({ requirement: r }) => (
                <li key={r.code}>
                  <Link href={`/standard#req-${r.code}`} title={r.text}>{r.code}</Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className={`block folds${isOpen("boundary") ? " open" : ""}`} aria-labelledby="boundary-title">
          <div className="intro">
            <div>
              <Tag>The boundary</Tag>
              <h2 id="boundary-title">Why none of this is certification</h2>
            </div>
            {fold("boundary", "Why none of this is certification")}
            <div>
              <p>
                The standard grades evidence in four tiers, strongest first, and stronger evidence
                counts for more. Everything you have just produced sits in the bottom one.
              </p>
              <p>
                An AIC Certified audit replaces attestation with operational data: your actual
                override records, your actual adverse communications, your actual disaggregated
                outcomes. That is the difference between saying a control exists and showing that it
                ran.
              </p>
            </div>
          </div>
          <ol className="tiers">
            {(["A", "B", "C", "D"] as const).map((t) => (
              <li key={t} className={`card tier-${t}`}>
                <Tag>Tier {t}</Tag>
                <div>
                  <h3>{TIER_MEANING[t].label}</h3>
                  <p>{TIER_MEANING[t].desc}</p>
                  {t === "D" && <p className="count">Every answer in this assessment</p>}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="block offer plain" aria-labelledby="declaration-title">
          <h2 id="declaration-title">
            {organisation ? `${organisation} endorses` : "We endorse"} the Declaration of
            Algorithmic Rights
          </h2>
          <div>
            <p>
              This is what AIC Aware confers: an endorsement of the five rights, declared by you. It
              is not the AIC Certified mark and it does not appear on the public registry. A badge
              confirms that a named person declared these answers; only an independent audit verifies
              them.
            </p>
            <div className="buttons">
              <Link href="/governance-hub#declaration" className="button">Read the Declaration</Link>
            </div>
          </div>
        </section>

        {/* This page used to issue the badge itself, keyed on whatever company
            name was typed into the form, so anyone could badge any company.
            Badges now come from a free platform account: a registered
            organisation, a named accountable person, a unique code with a public
            verify page, valid for twelve months. */}
        <section className="block closing" aria-labelledby="badge-title">
          <h2 id="badge-title">Get your verifiable AIC Aware badge</h2>
          <div>
            <p>
              Create a free AIC account{organisation ? ` for ${organisation}` : ""}, name the person
              accountable for your AI, and confirm your answers there. You&apos;ll receive a badge
              with its own code and a public verify page, an optional listing in the AIC Aware
              directory, and a place to track what it takes to get certified. The badge is valid for
              twelve months.
            </p>
            <div className="buttons">
              <a href={signupUrl} className="button gold">Create a free account</a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
