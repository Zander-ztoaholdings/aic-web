import type { Metadata } from "next";
import Link from "next/link";
import AicMark from "@/app/components/AicMark";
import Row from "@/app/components/Row";
import Tag from "@/app/components/Tag";
import { pageMetadata } from "@/lib/seo";
import "@/app/components/page.css";

export const metadata: Metadata = pageMetadata({
  path: "/intake",
  title: "Join the AIC founding cohort",
  description: "The founding cohort of organisations assessed against the AIC standard. What joining includes, what AIC will and will not do, and how to apply.",
  cardTitle: "Join the founding cohort",
  cardKicker: "AIC founding cohort",
});

/**
 * The call to action across the site, from October 2026.
 *
 * Built as an offer rather than a contact form: what joining gets you, in
 * the order you would use it, then the line AIC will not cross. That line is
 * stated on the offer itself because it is what makes the rest credible: AIC
 * sets up its own tools for you, and never designs the governance it later
 * certifies.
 *
 * No price, start date or cohort size is stated until it is decided. Each
 * belongs here once it is, and only as a true figure.
 */

const INCLUDED: { title: string; text: string }[] = [
  { title: "The platform, set up with you", text: "AIC connects your systems, imports your AI estate and gets your first evidence flowing, so your record starts filling itself rather than waiting on a project plan." },
  { title: "Your AI register and evidence, mapped", text: "Every AI system with its accountable person, and your evidence mapped to POPIA, ISO/IEC 42001 and the other frameworks you choose." },
  { title: "AIC Aware and its badge", text: "Your organisation's self-assessment and a badge you can show while the audit is under way, labelled for what it is." },
  { title: "Your assessment, first", text: "Founding-cohort organisations are assessed against the AIC standard before anyone else, and appear on the public register when certified." },
  { title: "A trust page and your insurer extract", text: "A public page for customers that reads from your live record, and an extract your insurer can read with a key you control." },
];

export default function IntakePage() {
  return (
    <div className="aic-page inner">
      <section className="opening">
        <div className="say">
          <Tag>Founding cohort</Tag>
          <div>
            <h1>Join the founding cohort</h1>
            <p>
              The first organisations to be assessed against the AIC standard start together. You
              come out of it able to show anyone who asks, whether a client, an insurer, your board
              or the Information Regulator, that a named person answers for each of your AI
              decisions.
            </p>
            <p>
              Places are limited, because every organisation in the cohort is assessed by AIC&apos;s
              own team.
            </p>
            <div className="buttons">
              <Link href="/contact?topic=intake" className="button gold">Apply for a place</Link>
              <Link href="/aware" className="button">Not sure yet? Take AIC Aware free</Link>
            </div>
          </div>
        </div>
        <div className="mark">
          <AicMark />
        </div>
      </section>

      <div className="paper">
        <section className="block offer first plain" aria-labelledby="who-title">
          <h2 id="who-title">Who it is for</h2>
          <p>
            Organisations that use AI, or automated scoring, in decisions that affect people:
            credit, insurance, hiring, healthcare, collections, pricing. If POPIA section 71 applies
            to you, the record you build here is how you show who answers for each automated
            decision.
          </p>
        </section>

        <section className="block" aria-labelledby="included-title">
          <div className="intro">
            <h2 id="included-title">What joining includes</h2>
            <p>In the order you would use it.</p>
          </div>
          <div className="terms">
            {INCLUDED.map((x, i) => (
              <Row key={x.title} level={3} title={`${i + 1}. ${x.title}`}>
                <p>{x.text}</p>
              </Row>
            ))}
          </div>
        </section>

        <section className="block closing" aria-labelledby="line-title">
          <h2 id="line-title">The line AIC will not cross</h2>
          <div>
            <p>
              AIC sets up its own tools for you. It never writes your policies or designs your
              oversight, because a certification body that designs what it later certifies is marking
              its own work. Your governance is yours; the audit tests it.
            </p>
            <p style={{ marginTop: 16 }}>
              Joining the intake does not make certification easier or more likely. Founding-cohort
              organisations are assessed against the same 44 requirements as everyone after them, and
              are certified by a body that is not yet accredited, which they should weigh. Their
              audits are also the evidence AIC&apos;s accreditation is built on.
            </p>
            <div className="buttons">
              <Link href="/contact?topic=intake" className="button gold">Apply for a place</Link>
              <Link href="/disclosures#accreditation" className="button">Read the accreditation status</Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
