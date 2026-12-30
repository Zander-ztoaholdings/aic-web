import Link from "next/link";
import Row from "@/app/components/Row";
import Tag from "@/app/components/Tag";
import "@/app/components/page.css";
import "@/app/platform/platform.css";
import "@/app/components/company.css";

/**
 * /insurers. The reader is an underwriter deciding whether a signal is worth
 * testing.
 *
 * - "Risk signal" is the operating term. Certification is the mechanism; the
 *   signal is the thing an insurer actually wants.
 * - Never "for premium benefit": a claim about pricing effect with no
 *   actuarial evidence behind it, on a page whose whole argument is that
 *   unevidenced claims are the problem.
 * - No pilot offer until a pilot protocol document exists to hand over.
 */

const comparison = [
  {
    dimension: "Source",
    proposal: "The insured, describing themselves",
    aic: "An independent assessment against published requirements",
  },
  {
    dimension: "Basis",
    proposal: "A tick box, or a paragraph of prose",
    aic: "Evidence an assessor examined, graded against 44 published requirements",
  },
  {
    dimension: "Scope",
    proposal: "Rarely defined: “we use AI responsibly”",
    aic: "Named systems and decision types, stated on the record",
  },
  {
    dimension: "Verification",
    proposal: "None available to you",
    aic: "Direct from AIC, no login, without asking the insured",
  },
  {
    dimension: "Currency",
    proposal: "True on the day it was signed, if then",
    aic: "Live status: suspensions and lapses show on the record",
  },
  {
    dimension: "Accountability",
    proposal: "Usually a department",
    aic: "A named individual who has signed a personal declaration",
  },
];

const record: [string, string][] = [
  ["Division", "D3 Reviewed: AI decides, humans review a defined sample"],
  ["Scope", "Retail credit origination and collections decisioning"],
  ["Accountable Person", "Named on the certificate record"],
  ["Issued", "14 Feb 2027"],
  ["Expires", "14 Aug 2028, on the 18-month cycle for D3"],
  ["Continuous monitoring", "Live, telemetry coherent with declared Division"],
  ["Status history", "No suspensions, no revocations"],
];

const steps = [
  {
    title: "An insured presents an AIC badge",
    detail:
      "Every AIC certificate will carry a QR code and a verify URL, printed on the badge, not just claimed in a proposal.",
  },
  {
    title: "You confirm it directly with AIC",
    detail:
      "The verify page answers in under 30 seconds, with no login: status, scope, Division and expiry.",
  },
  {
    title: "The status is never taken on trust",
    detail:
      "A suspended or lapsed certification shows plainly, with its history. A badge that can visibly lapse is a badge that means something.",
  },
];

const EXTRACT: [string, string][] = [
  ["What it contains", "Observations only: counts, coverage, rates and dates, each traceable to something on the record."],
  ["What it leaves out", "Any rating, grade or recommendation. Pricing and acceptance are yours, not AIC’s."],
  ["Who controls it", "The insured. They issue the key, and they can withdraw it."],
  ["Why it can be trusted", "It is built from the same source as the insured’s own overview, so you never see a different picture from the one they manage."],
];

export default function InsurersPage() {
  return (
    <div className="aic-page inner">
      <section className="opening product">
        <div className="say">
          <Tag>For insurers and underwriters</Tag>
          <div>
            <h1>You are already writing AI risk. You just cannot see it.</h1>
            <p>
              Somewhere in your book are insureds whose consequential decisions are made by systems
              nobody in the business can explain, with no named human accountable for the outcome.
              Nothing on a proposal form asks.
            </p>
            <div className="buttons">
              <Link href="/contact?topic=insurer" className="button gold">Talk about testing the signal</Link>
            </div>
          </div>
        </div>
        <div className="show">
          <div className="record-card">
            <p className="top">
              <span>aiccertified.cloud/verify</span>
              <strong>Illustrative record</strong>
            </p>
            <p className="number">AIC-D3-2027-0041: certified, active</p>
            <dl>
              {record.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <p className="note">
              AIC has issued no certificates. The <Link href="/registry">public register</Link> is empty and
              says so. This is the shape of the record, not a real one.
            </p>
          </div>
        </div>
      </section>

      <div className="paper">
        <section className="block offer first plain" aria-labelledby="stands-title">
          <h2 id="stands-title">Where this stands</h2>
          <div>
            <p>
              No insurer currently recognises AIC certification, and no organisation has been certified
              yet. This page sets out what the signal would be and how recognition would work. We would
              rather propose it than describe it as though it already exists.
            </p>
          </div>
        </section>

        {/* The value of the signal is only legible next to what an underwriter already has. */}
        <section className="block" aria-labelledby="signal-title">
          <div className="intro">
            <h2 id="signal-title">What you have today, and what this adds</h2>
            <p>
              The gap is not that organisations lie on proposal forms. It is that nothing on the form can
              be checked.
            </p>
          </div>
          <div className="versus">
            <div className="heads" aria-hidden="true">
              <span />
              <span>A proposal form today</span>
              <span>A verified AIC record</span>
            </div>
            {comparison.map((row) => (
              <div key={row.dimension}>
                <h3>{row.dimension}</h3>
                <p><span>Today</span>{row.proposal}</p>
                <p><span>With AIC</span>{row.aic}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="block" aria-labelledby="verify-title">
          <div className="intro">
            <h2 id="verify-title">Confirm a status directly from AIC, never from the insured</h2>
            <p>
              No login, no account, no call to us. The status history stays on the record: a revoked
              certificate is marked revoked, never quietly deleted.
            </p>
          </div>
          <ol className="thirds">
            {steps.map((step, i) => (
              <li key={step.title} className="card point">
                <Tag>{String(i + 1).padStart(2, "0")}</Tag>
                <h3>{step.title}</h3>
                <p>{step.detail}</p>
              </li>
            ))}
          </ol>
          <div className="buttons">
            <Link href="/verify" className="button solid">Verify a certificate</Link>
          </div>
        </section>

        {/* The platform's underwriting extract exists today, and it is the part
            of AIC an insurer can use before a single certificate is issued. */}
        <section className="block" aria-labelledby="between-title">
          <div className="intro">
            <h2 id="between-title">The record itself, if the insured lets you read it</h2>
            <p>
              A certificate is a point-in-time judgement. The record behind it is kept every day in the{" "}
              <Link href="/platform">AIC platform</Link>. An insured can issue you a key from their
              workspace, and with it you read an extract directly from AIC, whether or not they are
              certified yet.
            </p>
          </div>
          <div className="terms">
            {EXTRACT.map(([k, v]) => (
              <Row key={k} level={3} title={k}>
                <p>{v}</p>
              </Row>
            ))}
          </div>
        </section>

        <section className="block" aria-labelledby="mark-title">
          <div className="intro">
            <h2 id="mark-title">What the mark means, and what it does not</h2>
          </div>
          <div className="terms">
            <Row level={3} title="An evidence-based audit, not a self-declaration">
              <p>
                AIC certification is an evidence-based audit against published requirements, mapped to the
                regulatory frameworks that apply to the certified organisation. It confirms that a named
                individual is accountable for the organisation&apos;s AI-driven decisions, that an override
                process exists, and that the certification is checkable, not just claimed.
              </p>
            </Row>
            <Row level={3} title="Monitoring between audits">
              <p>
                AIC is developing Pulse, continuous monitoring between audits. When it is available,
                certified organisations whose Pulse telemetry is live and coherent will be able to carry a{" "}
                <strong>Continuously Monitored</strong> overlay.
              </p>
            </Row>
            <Row level={3} title="AIC Aware is not the audited mark">
              <p>
                <Link href="/aware">AIC Aware</Link> is a free, self-declared tool. It carries no independent
                verification, never appears on the certified register, and is not something an underwriter
                should price against.
              </p>
            </Row>
            <Row level={3} title="How recognition would read">
              <p>
                Where an insurer has agreed to treat AIC certification as a factor in underwriting, the
                certificate&apos;s verify page names that directly: &ldquo;AIC certified, recognised by
                [insurer name] as an underwriting consideration&rdquo;.
              </p>
              <p>
                Deliberately not &ldquo;for premium benefit&rdquo;. Whether verified AI accountability
                correlates with insurable risk is an open question, and the evidence to answer it does not
                exist yet.
              </p>
            </Row>
            <Row level={3} title="What AIC does not do">
              <p>
                AIC certifies governance, not products, and does not conduct assessments on behalf of an
                insurer or for insurance purposes. AIC does not price risk, underwrite, or advise on
                coverage. A certification is one input an insurer may choose to use. The decision, and the
                terms, remain the insurer&apos;s alone.
              </p>
              <p>
                The direction matters: insurers recognise AIC certification, AIC does not certify <em>for</em>{" "}
                insurance. That line is what keeps the certification body impartial, and it is not open to
                blurring.
              </p>
            </Row>
          </div>
        </section>

        {/* An invitation to test the signal, not a request to bless it. */}
        <section className="block closing" aria-labelledby="closing-title">
          <h2 id="closing-title">The useful question is whether this predicts anything</h2>
          <div>
            <p>
              AIC is not asking any insurer to endorse a certification. If this question interests your
              team, let&apos;s talk about how it could be tested: what would need measuring, what AIC would
              provide, and what would count as an answer either way.
            </p>
            <div className="buttons">
              <Link href="/contact?topic=insurer" className="button gold">Start that conversation</Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
