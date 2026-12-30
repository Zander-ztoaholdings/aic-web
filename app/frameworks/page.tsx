import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import Tag from "@/app/components/Tag";
import { shortDate } from "@/lib/dates";
import "@/app/components/page.css";
import "@/app/components/record.css";
import "./frameworks.css";
import { TRACKED_FRAMEWORKS } from "@/app/data/platform-data";
import { frameworks, frameworksReviewedAt } from "@/app/data/frameworks-data";

export const metadata: Metadata = pageMetadata({
  path: "/frameworks",
  title: "AI frameworks by industry and regulation",
  description: "How AI maps onto the safety disciplines industries already use, from SIL to model risk and medical software, and the 20 frameworks the AIC platform tracks.",
  cardTitle: "Industries already have a safety language. We map AI into it.",
  cardKicker: "Frameworks",
});

export default function FrameworksPage() {
  return (
    <div className="aic-page inner">
      <section className="opening short">
        <div className="say">
          <Tag>Frameworks</Tag>
          <div>
            <h1>Industries already have a safety language. We map AI into it.</h1>
            <div>
              <p>
                Rather than invent a new AI risk vocabulary, AIC maps AI-assisted decisions against the
                frameworks each industry already runs on: engineering&apos;s SIL ratings, banking&apos;s
                model risk management, medical software&apos;s safety classification.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="paper">
        <section className="block" aria-labelledby="industry-title">
          <div className="intro">
            <h2 id="industry-title">Three industries, mapped</h2>
            <p>
              These are the industries where we have enough genuine depth to publish a mapping, not an
              exhaustive list. Reviewed {shortDate(frameworksReviewedAt)}.
            </p>
          </div>
          <div className="thirds">
            {frameworks.map((fw) => (
              <Link key={fw.slug} href={`/frameworks/${fw.slug}`} className="card mapping">
                <Tag>{fw.ratingScale}</Tag>
                <span className="words">
                  <strong>{fw.industry}</strong>
                  <span>{fw.title}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* The other kind of framework AIC offers. Kept on this page so that
            "frameworks" on the website means everything AIC offers, while the
            difference between the two kinds stays explicit. */}
        <section className="block" aria-labelledby="tracked-title">
          <div className="intro">
            <h2 id="tracked-title">{TRACKED_FRAMEWORKS.length} frameworks you can track in the platform</h2>
            <p>
              Published laws and standards whose requirements the{" "}
              <Link href="/platform#compliance">platform</Link> tracks, with evidence from your connected
              systems mapped to each one. The <Link href="/regulatory-map">regulatory map</Link> shows
              which of them apply in each country.
            </p>
          </div>
          <ul className="tracked">
            {TRACKED_FRAMEWORKS.map((f) => (
              <li key={f.name}>
                <strong>{f.name}</strong>
                <span>{f.where}</span>
              </li>
            ))}
          </ul>
          <p className="note">
            A mapping says the evidence usually supports a requirement; it is not an auditor&apos;s conclusion.
          </p>
        </section>

        <section className="block offer first plain" aria-labelledby="scope-title">
          <h2 id="scope-title">What these pages are, and aren&apos;t</h2>
          <div>
            <p>
              Each industry page names the real, publicly documented standard it draws on, states
              AIC&apos;s position against it, and lists the safety measures a subject is expected to
              demonstrate, as outcomes.
            </p>
            <p>
              AIC&apos;s internal scoring, evidence thresholds and audit procedure are deliberately not
              published. A safety standard also tells you what to demonstrate, without telling you how an
              individual auditor will judge it.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
