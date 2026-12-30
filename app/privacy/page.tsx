import { CONTACT_EMAIL, GENERAL_EMAIL } from "@/lib/contact";
import { ANALYTICS_DEFAULT_ON } from "@/lib/analytics-mode";
import Row from "@/app/components/Row";
import Tag from "@/app/components/Tag";
import "@/app/components/page.css";

/** The PAIA manual mirrors the processing details here, so the two must change together. */
export default function PrivacyPolicy() {
  return (
    <div className="aic-page inner">
      <section className="opening short">
        <div className="say">
          <Tag>Privacy</Tag>
          <div>
            <h1>Privacy Policy</h1>
            <div>
              <p>
                AI Integrity Certification (Pty) Ltd is committed to the responsible, transparent, and
                lawful handling of personal information in accordance with the Protection of Personal
                Information Act 4 of 2013 (POPIA).
              </p>
              <p>Last updated: October 2026</p>
            </div>
          </div>
        </div>
      </section>

      <div className="paper">
        <section className="block terms" aria-label="The policy">
          <Row title="In short">
            <dl className="entries">
              {[
                { title: "Transparency", desc: "We clearly disclose what data we collect, why we collect it, and how it is used, before we collect it." },
                { title: "Security", desc: "Traffic is encrypted, stored secrets are encrypted individually, and access inside AIC is by role, with every administrative change recorded." },
                { title: "Your Rights", desc: "You have the right to access, correct, delete, and object to the processing of your personal information at any time." },
              ].map((item) => (
                <div key={item.title}>
                  <dt>{item.title}</dt>
                  <dd>{item.desc}</dd>
                </div>
              ))}
            </dl>
          </Row>
          <Row title="1. Who We Are">
            <p>
              AI Integrity Certification (Pty) Ltd (&ldquo;AIC&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) is a South African company
              providing AI governance certification services. We operate as a certification body
              and are the responsible party for personal information collected through this website
              and our certification platform.
            </p>
            <p>
              Our Information Officer is responsible for ensuring compliance with POPIA and can be
              contacted at the details in Section&nbsp;11 of this policy.
            </p>
          </Row>
          <Row title="2. What Personal Information We Collect">
            <p>
              We collect only the minimum personal information necessary to deliver our services.
              This includes:
            </p>
            <dl className="entries">
              {[
                { label: "Identity information", desc: "Name, job title, and professional credentials of Accountable Persons and certification contacts." },
                { label: "Contact information", desc: "Work email addresses and telephone numbers used for certification correspondence." },
                { label: "Organisational information", desc: "Business name, registration number, sector, and address of applicant organisations." },
                { label: "Audit evidence", desc: "Governance documents, policy records, decision logs, and bias assessment data submitted for certification review." },
                { label: "AIC Aware accounts", desc: "For organisations that register for an AIC Aware badge: the name, job title and email of the named Accountable Person, the answers to the AIC Aware questions, the name of the person who confirmed the declaration and when, and a one-way hash of the IP address used to accept it (never the address itself)." },
                { label: "Connected systems", desc: "For organisations that connect GitHub or an AI provider (OpenAI, Anthropic) to the platform: repository names and their branch, review and alert settings; the GitHub usernames of the authors and reviewers of recently merged pull requests; the list of packages a repository depends on; and daily usage and cost per AI model. We do not read source code, prompts, model outputs or your customers' data. If you choose to give us a read-only provider admin key instead of running our exporter, it is stored encrypted, used only to read usage, and deleted when you disconnect." },
                { label: "Website usage data", desc: "Google Analytics, and only if you allow it (see Section 9)." },
              ].map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.desc}</dd>
                </div>
              ))}
            </dl>
            <p>
              We do not collect special categories of personal information (race, health, religion,
              political views, biometric data) unless it is directly relevant to a bias audit and
              you have provided explicit written consent.
            </p>
          </Row>
          <Row title="3. Why We Collect It: Lawful Basis">
            <p>
              We process personal information on the following lawful bases under POPIA:
            </p>
            <dl className="entries">
              {[
                { basis: "Performance of a contract", reason: "To execute certification assessments, issue certificates, and maintain the public registry as agreed in the Assessment Agreement." },
                { basis: "Legitimate interest", reason: "To improve our services, detect fraud, and ensure the integrity of the certification process." },
                { basis: "Legal obligation", reason: "To maintain records required by POPIA, the Companies Act, and our accreditation obligations." },
                { basis: "Consent", reason: "For marketing communications, newsletter subscriptions, and any processing not covered above. You may withdraw consent at any time." },
              ].map((item) => (
                <div key={item.basis}>
                  <dt>{item.basis}</dt>
                  <dd>{item.reason}</dd>
                </div>
              ))}
            </dl>
          </Row>
          <Row title="4. Audit Evidence and Confidentiality">
            <p>
              Audit evidence submitted through the Governance Platform is processed exclusively
              for the purpose of the certification assessment. AIC does not:
            </p>
            <ul>
              {[
                "Use client audit data to train, fine-tune, or benchmark AI models.",
                "Share audit evidence with other certified or applicant organisations.",
                "Disclose the content of governance documents to third parties without written consent, except where required by law or accreditation oversight.",
                "Retain audit evidence beyond the defined retention period (see Section 6).",
              ].map((item) => <li key={item}>{item}</li>)}
            </ul>
          </Row>
          <Row title="5. Who We Share Information With">
            <p>
              We do not sell personal information. We share it only in the following circumstances:
            </p>
            <dl className="entries">
              {[
                { who: "Accreditation bodies", what: "AIC is not currently accredited. If it becomes accredited, the accreditation body may review assessment records as part of its oversight, under confidentiality obligations." },
                { who: "Auditors and assessors", what: "Independent auditors assigned to an assessment receive only the information necessary to conduct that assessment." },
                { who: "Infrastructure providers", what: "Cloud hosting and analytics providers (operating under data processing agreements) may process data on our behalf. They are contractually prohibited from using it for their own purposes." },
                { who: "Legal and regulatory authorities", what: "Where required by South African law, court order, or the Information Regulator." },
                { who: "Public registry", what: "For certified organisations: the organisation name, certification status band and certificate number. No numeric score is published. No personal information is published without consent." },
                { who: "AIC Aware badge verification", what: "Anyone checking a badge code sees the organisation's name as registered when the badge was issued, the issue and expiry dates, whether the badge is valid, expired or revoked (with the reason if revoked), and that a named person is accountable, but never that person's name, the organisation's answers or any result. Organisations that opt in are also listed in the AIC Aware directory by name and date." },
              ].map((item) => (
                <div key={item.who}>
                  <dt>{item.who}</dt>
                  <dd>{item.what}</dd>
                </div>
              ))}
            </dl>
          </Row>
          <Row title="6. How Long We Keep Your Information">
              <dl className="entries">
                {[
                    ["Certification records and audit evidence", "Duration of certification + 5 years"],
                    ["Accountable Person declarations", "Duration of certification + 5 years"],
                    ["AIC Aware badges and declarations", "Life of the badge + 5 years"],
                    ["AIC Aware answers (platform account)", "While the account is active + 2 years"],
                    ["AIC Aware self-check on the website (email, company, result)", "24 months from last contact"],
                    ["Website enquiry data", "24 months from last contact"],
                    ["Marketing consent records", "Until consent is withdrawn, then 2 years"],
                    ["Financial/invoicing records", "5 years (Companies Act requirement)"],
                ].map(([what, period]) => (
                  <div key={what}>
                    <dt>{what}</dt>
                    <dd>{period}</dd>
                  </div>
                ))}
              </dl>
            <p>
              At the end of a retention period, data is securely deleted or anonymised. You may
              request early deletion subject to our legal obligations (see Section&nbsp;7).
            </p>
          </Row>
          <Row title="7. Your Rights Under POPIA">
            <p>
              As a data subject under POPIA, you have the following rights. To exercise any of
              them, contact our Information Officer (Section&nbsp;11) with proof of identity.
            </p>
            <dl className="entries">
              {[
                { right: "Right to Access", desc: "Request a copy of the personal information we hold about you." },
                { right: "Right to Correction", desc: "Request correction of inaccurate or incomplete information." },
                { right: "Right to Deletion", desc: "Request deletion of your information where we no longer have a lawful basis to hold it." },
                { right: "Right to Object", desc: "Object to processing based on legitimate interest, including direct marketing." },
                { right: "Right to Restrict Processing", desc: "Request that we limit how we use your data while a dispute is resolved." },
                { right: "Right to Complain", desc: "Lodge a complaint with the Information Regulator of South Africa if you believe we have violated POPIA." },
              ].map((item) => (
                <div key={item.right}>
                  <dt>{item.right}</dt>
                  <dd>{item.desc}</dd>
                </div>
              ))}
            </dl>
            <p>
              <strong>Information Regulator:</strong> complaints can be lodged at{" "}
              <a href="https://inforegulator.org.za" target="_blank" rel="noopener noreferrer">inforegulator.org.za</a>.
              We will respond to all requests within 30 days.
            </p>
          </Row>
          <Row title="8. Automated Decision-Making">
            <p>
              AIC may use software to organise evidence and highlight possible gaps during an
              assessment. Anything it produces is <strong>advisory only</strong>:
              no certification decision is made without a qualified human auditor reviewing and
              approving the result. This is consistent with POPIA Section&nbsp;71 and with the
              principles of the AIC Declaration of Algorithmic Rights.
            </p>
          </Row>
          <Row title="9. Cookies and Analytics">
            {/* This said the site used Vercel Analytics, stored no personal
                identifiers and set no tracking cookies. All three were untrue:
                it runs Google Analytics, which assigns a persistent client
                identifier and sends behaviour to Google. Corrected 4 Sep 2026,
                and analytics no longer loads at all without consent. */}
            {ANALYTICS_DEFAULT_ON ? (
              <p>
                This website uses <strong>Google
                Analytics</strong>, and it currently loads for every visitor
                without asking first. We are not going to describe that as
                anything other than what it is: analytics cookies are set on
                your first page view, and you are not given the choice
                beforehand. If you would rather not be measured, block the
                script or use your browser&apos;s tracking protection,{" "}
                <a href={`mailto:${GENERAL_EMAIL}`}>
                  or tell us
                </a>{" "}
                and we will remove your data.
              </p>
            ) : (
              <p>
                This website uses <strong>Google
                Analytics</strong>, and only if you have explicitly allowed it.
                Until you do, the script is not loaded and no analytics cookie is
                set. Your browser keeps two things on your own device: the address
                you first arrived at during this visit, which is cleared when you
                close the tab, and your choice once you make it. Neither is sent
                anywhere unless you allow analytics; if you do, the first lets us
                see which page or link brought you here.
              </p>
            )}
            <p>
              If you allow it, Google Analytics sets cookies that assign your
              browser a persistent identifier and records which pages you visit,
              how you arrived, and your device and approximate location. That is
              personal information under POPIA, and it is processed by Google
              LLC, including on infrastructure outside South Africa. Google
              Analytics 4 does not log or store IP addresses. We use it to see
              which pages are read, which links and campaigns bring people here,
              and how many go on to register or get in touch, and for nothing
              else: there is no advertising, no remarketing, and no profile is
              built about you by us.
            </p>
            <p>
              When you first visit you can accept all, reject everything
              optional, or open the settings and switch analytics on or off;
              essential storage is the only thing that is always on. You can
              change your mind at any time with the Cookie settings link in
              the footer, and switching analytics off removes its cookies
              straight away. Nothing on this site requires analytics to
              function, so declining costs you nothing.
            </p>
          </Row>
          <Row title="10. Changes to This Policy">
            <p>
              We may update this policy from time to time. Material changes will be communicated
              via email to registered platform users and noted at the top of this page. Continued
              use of our services after the effective date of a change constitutes acceptance of
              the revised policy.
            </p>
          </Row>
          <Row title="11. Contact Our Information Officer">
                  <p>
                    Information Officer: Zander Wilken, AI Integrity Certification (Pty) Ltd, South Africa
                  </p>
                  <a href={`mailto:${CONTACT_EMAIL}`}>
                    {CONTACT_EMAIL}
                  </a>
                  <p>
                    All POPIA requests will be acknowledged within 5 business days and
                    responded to within 30 calendar days.
                  </p>
          </Row>
        </section>
      </div>
    </div>
  );
}
