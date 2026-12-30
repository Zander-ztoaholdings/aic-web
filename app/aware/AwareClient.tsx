"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  questions,
  categoryMeta,
  type Category,
  type Question,
} from "@/app/data/questions";
import { calculateAssessmentResult, type AssessmentResult } from "@/lib/scoring";
import { analyseAware, type AwareAnalysis } from "@/lib/aware-analysis";
import { requirements, RIGHTS, type RightCode } from "@/app/data/requirements-data";
import Tag from "@/app/components/Tag";
import AwareResults from "./AwareResults";
import { trackAwareStarted, trackAwareQuestionsDone, trackAwareCompleted, trackAwareReport } from "@/lib/analytics";
import "@/app/components/page.css";
import "./aware.css";

type Stage = "intro" | "section" | "quiz" | "review" | "gate" | "results";

const CATEGORY_LABEL: Record<Category, string> = {
  USAGE: "AI Usage Context",
  OVERSIGHT: "Human Oversight",
  TRANSPARENCY: "Transparency",
  INFRASTRUCTURE: "Infrastructure & Compliance",
};

const requirementByCode = new Map(requirements.map((r) => [r.code, r]));

function metaFor(category: Category) {
  return categoryMeta.find((c) => c.key === category)!;
}

function countIn(category: Category) {
  return questions.filter((q) => q.category === category).length;
}

/** The requirements a question tests against, expandable to their full text. */
function RequirementAnchor({ question }: { question: Question }) {
  const codes = question.requirements ?? [];
  if (codes.length === 0) return null;

  return (
    <details className="anchor">
      <summary>
        Tests against
        {codes.map((c) => (
          <b key={c}>{c}</b>
        ))}
      </summary>
      <ul>
        {codes.map((c) => {
          const r = requirementByCode.get(c);
          if (!r) return null;
          return (
            <li key={c}>
              <span>
                <b>{r.code}</b> {RIGHTS[r.right].name}
                {r.flagship && ", flagship"}
              </span>
              {r.text}
            </li>
          );
        })}
      </ul>
    </details>
  );
}

/** One bar per section, as long as its share of the questions. */
function Progress({ index }: { index: number }) {
  return (
    <div className="progress" role="progressbar" aria-label="Questions answered" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={index}>
      {categoryMeta.map((cat) => {
        const first = questions.findIndex((q) => q.category === cat.key);
        const n = countIn(cat.key);
        const done = Math.min(Math.max(index - first, 0), n) / n;
        return (
          <span key={cat.key} style={{ flexGrow: n }}>
            <i style={{ width: `${done * 100}%` }} />
          </span>
        );
      })}
    </div>
  );
}

export default function AwareClient() {
  const [stage, setStage] = useState<Stage>("intro");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [returnToReview, setReturnToReview] = useState(false);

  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [attested, setAttested] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const complete = Object.keys(answers).length === questions.length;

  const result: AssessmentResult | null = useMemo(
    () => (complete ? calculateAssessmentResult(answers) : null),
    [answers, complete]
  );
  const analysis: AwareAnalysis | null = useMemo(
    () => (complete ? analyseAware(answers) : null),
    [answers, complete]
  );

  const q = questions[index];

  // Each step replaces the one before it, so start it at the top of the window
  // and move the keyboard and screen reader to its heading.
  const page = useRef<HTMLDivElement>(null);
  const step = stage === "quiz" ? q.id : stage;
  const shown = useRef(step);
  useEffect(() => {
    if (shown.current === step) return;
    shown.current = step;
    window.scrollTo({ top: 0, behavior: "instant" });
    page.current?.querySelector<HTMLElement>("h1")?.focus({ preventScroll: true });
  }, [step]);

  function start() {
    trackAwareStarted();
    setStage("section");
  }

  function answer(value: number) {
    setAnswers((prev) => ({ ...prev, [q.id]: value }));

    if (returnToReview) {
      setReturnToReview(false);
      setTimeout(() => setStage("review"), 140);
      return;
    }

    const next = index + 1;
    if (next >= questions.length) {
      setTimeout(() => setStage("review"), 140);
      return;
    }
    setTimeout(() => {
      const crossing = questions[next].category !== q.category;
      setIndex(next);
      setStage(crossing ? "section" : "quiz");
    }, 140);
  }

  function back() {
    if (returnToReview) {
      setReturnToReview(false);
      setStage("review");
      return;
    }
    if (index > 0) {
      setIndex(index - 1);
      setStage("quiz");
    } else {
      setStage("intro");
    }
  }

  function editAnswer(i: number) {
    setIndex(i);
    setReturnToReview(true);
    setStage("quiz");
  }

  async function submitGate(e: React.FormEvent) {
    e.preventDefault();
    if (!result) return;
    setSubmitError(null);

    if (!attested) {
      setSubmitError("Please confirm the declaration. It is what the endorsement rests on.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          company: company.trim() || undefined,
          score: result.integrityScore,
          tier:
            result.tier.name === "Tier 1"
              ? "TIER_1"
              : result.tier.name === "Tier 2"
                ? "TIER_2"
                : "TIER_3",
          answers,
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success) {
        setSubmitError(data?.message || "Something went wrong recording your declaration.");
        setSubmitting(false);
        return;
      }
      trackAwareCompleted(result.tier.name);
      setStage("results");
    } catch {
      setSubmitError("Couldn't reach the server. Check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  async function downloadPDF() {
    if (!result || !analysis) return;
    trackAwareReport();
    const { generatePDFReport } = await import("@/lib/report-generator");
    await generatePDFReport(result, company.trim() || "Your Organisation", analysis);
  }

  const example = ["HU-7", "EX-5", "CO-1"].map((code) => requirementByCode.get(code)!);
  const section = metaFor(q.category);

  return (
    <div className="aic-page inner aware" ref={page}>
      {/* Leads with what you get back, because that is the reason to spend ten
          minutes here. */}
      {stage === "intro" && (
        <>
          <section className="opening">
            <div className="say">
              <Tag>AIC Aware, free and self-declared</Tag>
              <div>
                <h1>How accountable is your AI? Find out in ten minutes.</h1>
                <p>
                  {questions.length} questions against the same published standard AIC audits to. You
                  get back the Division you would be assessed in, and the requirements your own
                  answers put at risk, with the evidence an assessor would ask for.
                </p>
                <div className="buttons">
                  <button type="button" onClick={start} className="button gold">Start the assessment</button>
                </div>
                <p className="small">No account needed. Nothing is published without your say-so.</p>
              </div>
            </div>
            <div className="example">
              <div className="top">
                <Tag>What you get back</Tag>
                <span>Example</span>
              </div>
              <dl>
                <div>
                  <dt>Your Division</dt>
                  <dd className="large">3, Reviewed: AI decides, people review patterns and cases</dd>
                </div>
                <div>
                  <dt>Requirements your answers put at risk</dt>
                  {example.map((r) => (
                    <dd key={r.code} className="risk">
                      <b>{r.code}</b>
                      <span>{r.text.split(". ")[0].replace(/\.$/, "")}.</span>
                    </dd>
                  ))}
                </div>
                <div>
                  <dt>And</dt>
                  <dd>
                    The evidence an assessor would ask for, a report to download, and a badge once
                    your organisation takes it from a platform account.
                  </dd>
                </div>
              </dl>
            </div>
          </section>

          <div className="paper">
            <section className="block" aria-labelledby="sections-title">
              <div className="intro">
                <h2 id="sections-title">Four sections, weighted the way the standard weights them</h2>
                <p>
                  Answer honestly. The output is a list of your own gaps, and a list built from
                  flattering answers is worth nothing to you. Every question shows why it is asked
                  and which published requirements it bears on, so you can check the instrument
                  rather than trust it.
                </p>
              </div>
              <ol className="fours">
                {categoryMeta.map((cat) => (
                  <li key={cat.key} className="card">
                    <Tag>{countIn(cat.key)} questions</Tag>
                    <div>
                      <p className="figure">{Math.round(cat.weight * 100)}%<small> of the result</small></p>
                      <h3>{CATEGORY_LABEL[cat.key]}</h3>
                      <p>{cat.purpose}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="buttons">
                <button type="button" onClick={start} className="button solid">Begin the assessment</button>
                <Link href="/aware/directory" className="button">See who else has declared</Link>
              </div>
            </section>
          </div>
        </>
      )}

      {stage === "section" && (
        <section key={q.category} className="opening step">
          <div className="say">
            <Tag>
              Section {categoryMeta.indexOf(section) + 1} of {categoryMeta.length}
            </Tag>
            <div>
              <h1 tabIndex={-1}>{CATEGORY_LABEL[q.category]}</h1>
              <p>{section.purpose}</p>
              <div className="buttons">
                <button type="button" onClick={() => setStage("quiz")} className="button gold">Continue</button>
              </div>
            </div>
          </div>
          <dl className="numbers-in-brief">
            <div>
              <dt>Questions</dt>
              <dd>{countIn(q.category)}</dd>
            </div>
            <div>
              <dt>Of the score</dt>
              <dd>{Math.round(section.weight * 100)}%</dd>
            </div>
            <div className="wide">
              <dt>Rights touched</dt>
              <dd>{section.rights.map((r) => RIGHTS[r as RightCode].name).join(", ")}</dd>
            </div>
          </dl>
        </section>
      )}

      {stage === "quiz" && (
        <div key={q.id} className="stage step">
          <Progress index={index} />
          <div className="question">
            <div className="ask">
              <Tag>
                {CATEGORY_LABEL[q.category]}, {index + 1} of {questions.length}
              </Tag>
              <h1 tabIndex={-1}>{q.text}</h1>
            </div>
            <div className="options">
              {q.options.map((opt) => (
                <button
                  key={opt.text}
                  type="button"
                  aria-pressed={answers[q.id] === opt.value}
                  onClick={() => answer(opt.value)}
                >
                  {opt.text}
                </button>
              ))}
            </div>
            <div className="why">
              {q.rationale && (
                <>
                  <h2>Why this is asked</h2>
                  <p>{q.rationale}</p>
                </>
              )}
              <RequirementAnchor question={q} />
              <button type="button" onClick={back} className="button">
                {returnToReview ? "Back to review" : "Back"}
              </button>
            </div>
          </div>
        </div>
      )}

      {stage === "review" && (
        <div className="stage step">
          <Progress index={questions.length} />
          <div className="head">
            <div>
              <Tag>Before you see the result</Tag>
              <h1 tabIndex={-1}>Review your answers</h1>
            </div>
            <p>
              The gap register is built directly from these, so it is worth thirty seconds. Change
              anything that reads more optimistically than the reality.
            </p>
          </div>
          {categoryMeta.map((cat) => (
            <section key={cat.key} className="answers">
              <h2>{CATEGORY_LABEL[cat.key]}</h2>
              <ul>
                {questions.map((qq, i) =>
                  qq.category === cat.key ? (
                    <li key={qq.id}>
                      <div>
                        <p className="soft">{qq.text}</p>
                        <p>{qq.options.find((o) => o.value === answers[qq.id])?.text ?? "-"}</p>
                      </div>
                      <button type="button" onClick={() => editAnswer(i)} className="button" aria-label={`Change: ${qq.text}`}>
                        Change
                      </button>
                    </li>
                  ) : null
                )}
              </ul>
            </section>
          ))}
          <div className="buttons end">
            <button type="button" onClick={() => { trackAwareQuestionsDone(); setStage("gate"); }} className="button gold">
              These are accurate, continue
            </button>
          </div>
        </div>
      )}

      {stage === "gate" && result && (
        <div className="stage step">
          <Progress index={questions.length} />
          <div className="question">
            <div className="ask">
              <Tag>Last step</Tag>
              <h1 tabIndex={-1}>Where should the report go?</h1>
              <p>
                Your answers are already recorded against nothing but this session until you submit.
                We ask for an email so the report has somewhere to go and so we can follow up on the
                gaps it surfaces. Nothing here is sold or shared.
              </p>
            </div>
            <form onSubmit={submitGate} className="card">
              <label>
                Work email
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                />
              </label>
              <label>
                Organisation name
                <input
                  type="text"
                  autoComplete="organization"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Optional"
                />
              </label>
              {/* The badge and directory listing are issued from a free platform
                  account, not from here: a checkbox on an anonymous form let anyone
                  list, and badge, any company name. See app/aware/AwareResults.tsx. */}
              <label className="confirm">
                <input type="checkbox" checked={attested} onChange={(e) => setAttested(e.target.checked)} />
                <span>
                  I confirm these answers reflect my organisation&apos;s AI governance practices to
                  the best of my knowledge, and I understand this is a self-declaration (Tier D
                  evidence under the standard), not an independent audit, and that it confers
                  neither AIC Assessed nor AIC Certified status.
                </span>
              </label>
              {submitError && <p role="alert" className="error">{submitError}</p>}
              <button type="submit" disabled={submitting} className="button gold">
                {submitting ? "Recording your declaration…" : "See my full result"}
              </button>
            </form>
          </div>
        </div>
      )}

      {stage === "results" && result && analysis && (
        <AwareResults result={result} analysis={analysis} organisation={company.trim()} onDownload={downloadPDF} />
      )}
    </div>
  );
}
