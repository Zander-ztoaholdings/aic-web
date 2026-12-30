import Link from "next/link";
import AicMark from "@/app/components/AicMark";
import Row from "@/app/components/Row";
import Safeguards from "@/app/components/Safeguards";
import Tag from "@/app/components/Tag";
import { CONTACT_EMAIL } from "@/lib/contact";
import "@/app/components/page.css";

// Rewritten 7 September 2026. The previous version asserted a set of running
// processes that did not exist: an actively maintained Impartiality Risk
// Register reviewed every quarter, an annually published summary of
// safeguards, a risk register available to certificate holders on request,
// separation between assessor and decision-maker, and an annual directors'
// review. None of it had happened, and AIC's own compliance matrix
// (401-COMPLIANCE-OBLIGATIONS) recorded this statement as not in place while
// the page was live claiming otherwise.
//
// It also contradicted /disclosures twice: that page states the separation
// rule as a permanent bar, while this one downgraded it to a three-year
// cooling-off period, and that page states plainly that no impartiality
// report has ever been published.
//
// The page now uses the same three-state vocabulary as /disclosures
// (in force, committed, not yet in place) because a commitment and a
// running mechanism are different things, and the distinction is the whole
// point of the document.

const PROHIBITIONS = [
  "Provide consultancy or advisory services to any organisation that is applying for, or holds, AIC certification.",
  "Design, write, review or implement the policies, controls or documentation that AIC will later assess.",
  "Assess work they have personally produced, reviewed or approved, regardless of how much time has passed.",
  "Assess any organisation by which they have been employed within the preceding 24 months.",
  "Accept gifts, entertainment or other inducements from applicants or certificate holders, beyond token hospitality.",
  "Participate in any certification decision (scoring, reviewing or approving) for a candidate they have trained, coached or mentored within the preceding 12 months.",
  "Hold a financial interest in, or receive remuneration from, any organisation subject to AIC assessment.",
  "Make a certification decision contingent on the applicant procuring any other AIC service.",
];

const DECLARATIONS = [
  { title: "Declare on appointment", desc: "Complete a Conflicts of Interest Declaration before commencing any role at AIC, disclosing relevant relationships, employment history and financial interests." },
  { title: "Declare per engagement", desc: "Before each assessment, certify in writing that no conflict exists with the applicant organisation, or disclose any potential conflict for review." },
  { title: "Declare ongoing changes", desc: "Notify AIC's directors within 5 business days of any new relationship, employment offer or financial interest that could affect impartiality." },
  { title: "Accept recusal", desc: "Where a declared conflict cannot be adequately managed, the individual recuses themselves from the engagement entirely, and the applicant is reassigned without prejudice." },
];

const DECISION = [
  { title: "Assessment", desc: "Conducted by a qualified assessor with no conflict with the applicant. Produces a scored Evidence Record." },
  { title: "Review", desc: "An independent reviewer examines the Evidence Record and the assessor's findings before any decision is made." },
  { title: "Decision", desc: "The decision is made by someone who took no part in the assessment or the review." },
];

const CONCERNS = [
  `Write to ${CONTACT_EMAIL}, marked “Impartiality Concern”.`,
  "AIC acknowledges receipt within 5 business days.",
  "The concern is investigated by someone not involved in the matter under review. Where AIC's size makes that impossible, we will say so, and refer the matter to an external reviewer rather than mark our own work.",
  "A written response setting out findings and any remedial action, within 30 days.",
  "Once AIC is accredited, an unsatisfactory response may be escalated to its accreditation body. AIC is not accredited today, so that route does not yet exist, and we would rather say so than imply an appeal path that leads nowhere.",
];

export default function ImpartialityStatement() {
  return (
    <div className="aic-page inner">
      <section className="opening">
        <div className="say">
          <Tag>Version 2.0, 7 Sep 2026</Tag>
          <div>
            <h1>Statement of Impartiality</h1>
            <p>
              A certification body that cannot say where its own safeguards stand has no business
              grading anyone else. Every mechanism below is marked with what it actually is today:
              running, committed, or not yet in place.
            </p>
            <p>Next scheduled review: December 2026</p>
          </div>
        </div>
        <div className="mark">
          <AicMark />
        </div>
      </section>

      <div className="paper">
        <section className="block offer first plain" aria-labelledby="today-title">
          <h2 id="today-title">Where AIC stands today</h2>
          <div>
            <p>
              AIC has certified no organisations and holds no accreditation. It is a small body,
              which means some of the separations a mature certification body relies on are
              commitments here rather than running mechanisms. Those are marked as such throughout,
              and the gaps that matter (an independent reviewer, a conflicts panel) are tied to the
              first certificate being issued, not to some later milestone.
            </p>
            <div className="buttons">
              <Link href="/disclosures" className="button">Full public disclosures</Link>
            </div>
          </div>
        </section>

        <section className="block closing" aria-labelledby="rule-title">
          <h2 id="rule-title">The AIC Separation Rule</h2>
          <div>
            <p>
              AIC will never advise and certify the same organisation. This is a permanent bar, not
              a cooling-off period. An organisation that has received consultancy or advisory
              services from AIC, or from any person acting on AIC&apos;s behalf, is not eligible for
              AIC certification.
            </p>
            <p style={{ marginTop: 16 }}>
              Teaching is treated separately and deliberately. AIC&apos;s workshops explain the
              standard and the regulation; they never design, review or implement a
              participant&apos;s controls. An organisation AIC has taught may still seek
              certification, but the individual who taught them takes no part in assessing or
              deciding it, and any material that AIC itself shaped is out of scope for AIC to
              assess, permanently.
            </p>
          </div>
        </section>

        <section className="block" aria-labelledby="safeguards-title">
          <div className="intro">
            <h2 id="safeguards-title">Safeguards, and their actual status</h2>
            <p>
              A commitment we have made and a mechanism that is already running are different
              things. Each safeguard below is marked with which it is.
            </p>
          </div>
          <Safeguards level={3} />
        </section>

        <section className="block" aria-labelledby="statement-title">
          <div className="intro">
            <h2 id="statement-title">The statement in full</h2>
          </div>
          <div className="terms">
            <Row level={3} title="Our commitment">
              <p>
                AI Integrity Certification (Pty) Ltd (&ldquo;AIC&rdquo;) is committed to
                impartiality in all its certification activities. Impartiality means that AIC&apos;s
                certification decisions are based solely on objective evidence, assessed by
                competent and independent personnel, and are not influenced by commercial, financial
                or personal interests.
              </p>
              <p>
                AIC will not allow commercial pressure, applicant relationships or external
                influences to compromise the integrity of any assessment or certification decision.
                This commitment applies to all directors, employees, contractors and auditors acting
                on behalf of AIC.
              </p>
            </Row>
            <Row level={3} title="Conflict of interest prohibitions">
              <p>
                These are binding rules on AIC personnel, in force now. They constrain what AIC may
                do from the first engagement onward, rather than describing a process that has
                already run. AIC personnel may not:
              </p>
              <ul>
                {PROHIBITIONS.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </Row>
            <Row level={3} title="Conflict declaration obligations">
              <p>
                The declaration form is drafted and will be signed before the first assessment AIC
                carries out. No assessment has been carried out, so no declaration has yet been
                signed, which is why this section describes an obligation rather than a history.
              </p>
              <ol>
                {DECLARATIONS.map((d) => <li key={d.title}><strong>{d.title}.</strong> {d.desc}</li>)}
              </ol>
            </Row>
            <Row level={3} title="Independent decision-making">
              <p>
                A certification decision should not be made by the person who carried out the
                assessment. AIC cannot claim that separation today: it is a small body, and the
                assessor and the decision-maker would currently be the same person. We are stating
                that plainly rather than describing a three-stage process that does not yet have
                three people in it.
              </p>
              <p>
                The model below is what AIC commits to operating. An independent reviewer will be
                appointed to fill the review and decision roles{" "}
                <strong>before the first certificate is issued</strong>, not deferred to
                accreditation, because a decision nobody independent has checked is the thing
                certification is supposed to prevent.
              </p>
              <ol>
                {DECISION.map((d) => <li key={d.title}><strong>{d.title}.</strong> {d.desc}</li>)}
              </ol>
              <p>Status: committed, not yet operating. AIC has issued no certificates.</p>
            </Row>
            <Row level={3} title="Identifying threats to impartiality">
              <p>
                AIC maintains a risk register covering the business as a whole. It already records
                the structural conflicts most likely to compromise a certification body: the
                incentive to pass a paying client, and the deeper conflict that arises when the body
                that certifies also disciplines the people it earns fees from.
              </p>
              <p>
                What is being added is a dedicated impartiality analysis: each recognised threat
                category (self-interest, self-review, advocacy, over-familiarity, intimidation and
                competition) assessed against AIC&apos;s actual relationships, reviewed on a
                quarterly cycle with the outcome dated. The first such review is scheduled for
                December 2026. Until a review has happened, this page will not describe one as
                routine.
              </p>
            </Row>
            <Row level={3} title="Raising an impartiality concern">
              <p>
                Any applicant, certificate holder or third party who believes AIC&apos;s
                impartiality has been compromised may raise a concern at any time. AIC treats such
                concerns as seriously as a challenge to an assessment decision. What we commit to:
              </p>
              <ol>
                {CONCERNS.map((c) => <li key={c}>{c}</li>)}
              </ol>
            </Row>
            <Row level={3} title="How this statement is reviewed">
              <p>
                This statement is reviewed on a quarterly cycle alongside the impartiality risk
                analysis, and in full once a year. It is also reviewed out of cycle whenever
                something happens that could change the answer: a new engagement, a change in
                ownership or personnel, a complaint, or an organisation AIC has taught seeking
                certification. The version date above records the last review, and it is intended to
                be checked: a date that has gone stale is itself a finding.
              </p>
            </Row>
          </div>
          <div className="buttons">
            <a href="/AIC-Declaration-of-Algorithmic-Rights.pdf" download className="button">Download the Declaration of Rights</a>
            <a href="https://www.sanas.co.za" target="_blank" rel="noopener noreferrer" className="button">SANAS</a>
          </div>
        </section>
      </div>
    </div>
  );
}
