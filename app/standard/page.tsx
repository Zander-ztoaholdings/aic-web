import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import StandardClient from "./StandardClient";
import Tag from "@/app/components/Tag";
import {
  requirements,
  STANDARD_VERSION,
  STANDARD_ISSUED,
} from "@/app/data/requirements-data";
import "@/app/components/page.css";
import "./standard.css";

export const metadata: Metadata = pageMetadata({
  path: "/standard",
  title: "The AIC standard: 44 AI accountability requirements",
  description: "Every requirement AIC assesses against, published in full: what each tests, which Divisions it applies to and the evidence it takes. Version 1, open to challenge.",
  cardTitle: "What we actually test: 44 requirements, published in full",
  cardKicker: "The AIC standard",
});

export default function StandardPage() {
  const flagships = requirements.filter((r) => r.flagship).length;
  const facts: [string, string][] = [
    [String(requirements.length), "requirements"],
    ["5", "rights"],
    ["5", "Divisions"],
    [String(flagships), "hard to fake"],
  ];

  const issued = new Date(STANDARD_ISSUED).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).replace("Sept", "Sep");

  return (
    <div className="aic-page inner standard">
      <section className="opening">
        <div className="say">
          <Tag>The AIC standard, {STANDARD_VERSION}, issued {issued}</Tag>
          <div>
            <h1>What we actually test</h1>
            <p>
              Every organisation asks the same first question: what exactly will you assess us
              against? This is the answer, in full: every requirement, what it demands, and the
              evidence it takes. A certification scheme nobody can read is a scheme nobody should
              trust.
            </p>
          </div>
        </div>
        <dl className="numbers-in-brief">
          {facts.map(([n, label]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{n}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="paper">
        <StandardClient />

        {/* What the page is not. Stated plainly, but after the standard rather
            than as boxes a reader has to get through first. */}
        <section className="block thirds notes" aria-label="What this page leaves out">
          <div className="card">
            <h2>How each requirement is tested stays with AIC</h2>
            <p>
              What we test and what evidence it takes is public. The procedure an auditor follows to
              test it is not, the same way any standard tells you what to demonstrate without
              telling you how an individual auditor will judge it.
            </p>
          </div>
          <div className="card">
            <h2>The ISO/IEC 42001 mapping is not here yet</h2>
            <p>
              It is drafted, but indicative until we have checked it against the purchased standard
              text. Publishing an unverified mapping to an international standard is exactly the kind
              of unbacked claim AIC exists to catch.
            </p>
          </div>
          <div className="card">
            <h2>Thresholds are provisional</h2>
            <p>
              The empathy floor, the disparate impact ratio and correction response times will be
              confirmed before the first certificate is issued, and any change is recorded with its
              reason. No organisation has been certified yet; the{" "}
              <Link href="/registry">public register</Link> is empty and says so.{" "}
              <Link href="/certification">How the Divisions and the assessment work</Link>
            </p>
          </div>
        </section>

        <section className="block closing" aria-labelledby="challenge-title">
          <h2 id="challenge-title">Tell us where this is wrong</h2>
          <div>
            <p>
              This is version 1, published to be challenged. If a requirement cannot be measured, a
              threshold sits in the wrong place, or we have missed something that matters in your
              sector, we would rather hear it now than defend it later. Substantive challenges
              change the standard and are credited in the revision record.
            </p>
            <div className="buttons">
              <Link href="/contact?enquiry=standard" className="button gold">Challenge a requirement</Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
