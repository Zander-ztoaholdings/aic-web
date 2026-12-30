import Link from "next/link";
import LazyFilm from "@/app/components/home/LazyFilm";
import Tag from "@/app/components/Tag";
import { DIVISION_PROFILES } from "@/app/data/divisions";
import "@/app/components/page.css";

/**
 * What this page adds to each Division. The words that describe what a Division
 * IS live in app/data/divisions.ts, because the regulatory map shows them too
 * and two copies of the same definition is how a certification body ends up
 * publishing two different accounts of its own standard.
 */
const AUDIT: Record<number, { look: string; what: string; product: string; value?: string }> = {
  1: {
    look: "white",
    what: "Human accountability structures documented, no undisclosed AI in use, POPIA-compliant human data processing. Shadow AI audit confirms no automated decision systems.",
    product: "Sovereign Assessment: point-in-time audit + annual renewal.",
    value: "Prove you are fully human-accountable before regulators, clients, or media ask.",
  },
  2: {
    look: "gold",
    what: "Every AI system registered. Override process tested and evidenced. Decision records include both AI recommendation and human decision. Explanation mechanisms exist. Rejection communications meet dignity standards. Appeal processes functional. AI involvement disclosed to affected persons.",
    product: "Continuous Pulse monitoring (in development).",
  },
  3: {
    look: "steel",
    what: "AI systems registered with documented risk categories. Periodic human review schedules documented and evidenced. Escalation protocols for flagged decisions functional. Bias testing conducted quarterly. Correction SLA ≤ 10 business days. Full transparency to users.",
    product: "Pulse monitoring (in development).",
  },
  4: {
    look: "navy",
    what: "All AI systems registered with documented purpose and risk category. Continuous technical monitoring in place (drift detection, performance metrics). Annual human review documented. Users informed they are interacting with AI. Anomaly escalation path exists.",
    product: "Pulse monitoring (in development), focused on drift detection and aggregate pattern alerts.",
  },
  5: {
    look: "black",
    what: "AI product has documented accountability architecture for downstream users. Product includes human override capabilities. Explanation mechanisms built into the product. Bias testing conducted on training data and documented. Transparency disclosure published for each product. Process exists for receiving and responding to downstream incident reports.",
    product: "Builder Certification: product-level certification. Each AI product sold receives its own certification. Analogous to CE marking or ISO product certification.",
  },
};

const STEPS = [
  { title: "Self-Assessment", desc: "Complete AIC's diagnostic questionnaire to identify your Division classification based on how your organisation relates to AI in consequential decisions." },
  { title: "Gap Analysis", desc: "AIC conducts a structured gap analysis against the accountability requirements for your Division, identifying what evidence and controls are needed." },
  { title: "Evidence Review", desc: "Submit documentation of your human accountability structures, AI system registrations, override processes, and monitoring mechanisms." },
  { title: "Certification Audit", desc: "An AIC auditor conducts the formal assessment. For Sovereign and Builder certifications, this is a point-in-time audit." },
  { title: "Certification & Pulse", desc: "Upon passing, receive your AIC Division certificate. Once Pulse monitoring is available, Supervised, Reviewed, and Monitored organisations will move onto it." },
];

export default function CertificationPage() {
  return (
    <div className="aic-page inner">
      <section className="opening">
        <div className="say">
          <Tag>AIC Five-Division Framework</Tag>
          <div>
            <h1>Accountability calibrated to AI</h1>
            <p>
              AIC certification is structured around how your organisation actually relates to AI in
              consequential decisions, not a one-size-fits-all compliance checkbox. Choose the
              Division that reflects your reality.
            </p>
            <div className="buttons">
              <Link href="/contact" className="button gold">Contact us</Link>
              <Link href="/standard#hu" className="button">Read the accountability requirements</Link>
            </div>
          </div>
        </div>
        <div className="moving" aria-hidden="true">
          <LazyFilm src="/media/aic-signature.mp4" poster="/media/aic-signature-poster.jpg" />
        </div>
      </section>

      <div className="paper">
        {/* Said to the organisation considering certification, in the second
            person, because they are the party giving something up. Selling this
            as pure upside would be the easier copy and a worse signal: a mark
            that costs its holder nothing tells a regulator, an insurer and a
            claimant nothing either. */}
        <section className="block offer first plain" aria-labelledby="cost-title">
          <h2 id="cost-title">Be clear about what you are agreeing to</h2>
          <div>
            <p>
              Certification closes off the position most organisations still have available when an
              automated decision causes harm: that the system did it, that nobody understood it well
              enough to be responsible, and that no individual can therefore be held to it.
            </p>
            <p>
              A named person in your organisation signs a declaration accepting personal
              accountability for those decisions, and is interviewed on whether they can describe how
              the system actually behaves without checking with anyone. After that, &ldquo;nobody
              knew&rdquo; is not available to you. That is the cost, and it is the entire reason the
              mark carries weight.
            </p>
          </div>
        </section>

        <section id="divisions" className="block" aria-labelledby="divisions-title">
          <div className="intro">
            <h2 id="divisions-title">Your relationship with AI decides what we certify</h2>
            <div>
              <p>
                A hospital where a clinician signs off every AI diagnostic is a different
                organisation from a platform where algorithms run autonomously with periodic review.
                Certification is calibrated to which of those you actually are, because a single
                generic standard would miss the only distinction that matters. Each Division carries
                its own requirements, monitoring obligations and primary KPI. Find yours.
              </p>
              <nav aria-label="Jump to a Division" className="jump">
                {DIVISION_PROFILES.map((d) => (
                  <a key={d.division} href={`#division-0${d.division}`} className="button">
                    {d.division} {d.name}
                  </a>
                ))}
              </nav>
            </div>
          </div>
          <div className="divisions">
            {DIVISION_PROFILES.map((d) => {
              const { look, what, product, value } = AUDIT[d.division]!;
              return (
                <article key={d.division} id={`division-0${d.division}`} className="division">
                  <div className={`face ${look}`}>
                    <Tag>Division {d.division}</Tag>
                    <div>
                      <h3>{d.name}</h3>
                      <p>{d.tagline}</p>
                    </div>
                  </div>
                  <dl className="facts">
                    <Fact name="Who this is" wide>{d.who}</Fact>
                    {d.examples && <Fact name="Examples" wide>{d.examples}</Fact>}
                    <Fact name="What AIC certifies" wide>{what}</Fact>
                    <Fact name="Primary KPI">{d.kpi}</Fact>
                    <Fact name="AIC product">{product}</Fact>
                    {value && <Fact name="Value proposition" wide>{value}</Fact>}
                    {d.note && <Fact name="Note" wide>{d.note}</Fact>}
                  </dl>
                </article>
              );
            })}
          </div>
        </section>

        <section className="block" aria-labelledby="steps-title">
          <div className="intro">
            <h2 id="steps-title">Your certification journey</h2>
            <p>
              Five steps from self-assessment to certified, with ongoing Pulse monitoring, now in
              development, to follow for organisations in Divisions 2, 3 and 4. Not ready for an
              audit yet? Start with{" "}
              <Link href="/aware">the free, self-declared AIC Aware assessment</Link>.
            </p>
          </div>
          <ol className="steps">
            {STEPS.map((s, i) => (
              <li key={s.title} className="card">
                <Tag>Step {i + 1}</Tag>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="block closing" aria-labelledby="closing-title">
          <h2 id="closing-title">Ready to certify your accountability?</h2>
          <div>
            <p>
              Start with a diagnostic conversation. AIC will help you identify the right Division,
              understand the gap, and design a certification pathway that fits your organisation.
            </p>
            <div className="buttons">
              <Link href="/contact" className="button gold">Contact us</Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function Fact({ name, wide, children }: { name: string; wide?: boolean; children: string }) {
  return (
    <div className={wide ? "wide" : undefined}>
      <dt>{name}</dt>
      <dd>{children}</dd>
    </div>
  );
}
