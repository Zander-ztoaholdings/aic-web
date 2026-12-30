import { CONTACT_EMAIL } from "@/lib/contact";
import Row from "@/app/components/Row";
import Tag from "@/app/components/Tag";
import "@/app/components/page.css";

export default function TermsOfUse() {
  return (
    <div className="aic-page inner">
      <section className="opening short">
        <div className="say">
          <Tag>Agreement</Tag>
          <div>
            <h1>Terms of Use</h1>
            <div>
              <p>
                These terms govern your access to the AIC website, certification platform, public registry,
                and all intellectual property relating to the AIC certification programme and the
                Declaration of Algorithmic Rights.
              </p>
              <p>Last updated: October 2026</p>
            </div>
          </div>
        </div>
      </section>

      <div className="paper">
        <section className="block terms" aria-label="The terms">
          <Row title="1. Parties and Acceptance">
            <p>
              These Terms of Use (&ldquo;Terms&rdquo;) constitute a legally binding agreement between you
              (&ldquo;you&rdquo;, &ldquo;user&rdquo;) and AI Integrity Certification (Pty) Ltd (&ldquo;AIC&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;),
              a company registered in the Republic of South Africa.
            </p>
            <p>
              By accessing this website, creating an account on the Governance Platform, or
              engaging AIC&apos;s certification services, you confirm that you have read, understood,
              and agree to be bound by these Terms and our Privacy Policy. If you are accepting
              on behalf of an organisation, you warrant that you have authority to bind that
              organisation.
            </p>
            <p>
              If you do not agree to these Terms, you must not access or use our services.
            </p>
          </Row>
          <Row title="2. Definitions">
            <dl className="entries">
              {[
                { term: "\"Platform\"", def: "The AIC Governance Platform at aiccertified.cloud, including the certification workspace, public registry, and assessment tools." },
                { term: "\"Services\"", def: "Organisational certification assessments, bias analysis, and related advisory outputs." },
                { term: "\"Certification Marks\"", def: "The trademarks, logos, badges, and trust mark SVGs owned by AIC, including \"AIC Certified\" and \"AIC Methodology Assessed\"." },
                { term: "\"Declaration\"", def: "The Declaration of Algorithmic Rights published by AIC under Creative Commons Attribution 4.0." },
                { term: "\"Accountable Person\"", def: "The named individual documented as responsible for an AI system under the AIC certification framework." },
                { term: "\"Integrity Score\"", def: "The 0–100 numeric representation of an organisation's verified compliance across the five algorithmic rights." },
              ].map((item) => (
                <div key={item.term}>
                  <dt>{item.term}</dt>
                  <dd>{item.def}</dd>
                </div>
              ))}
            </dl>
          </Row>
          <Row title="3. Access and Account Registration">
            <p>
              Certain features of the Platform require account registration. You agree to:
            </p>
            <ul>
              {[
                "Provide accurate, current, and complete registration information.",
                "Keep your login credentials confidential and notify us immediately of any unauthorised access.",
                "Take responsibility for all activity that occurs under your account.",
                "Not share or transfer your account to any other person or entity.",
                "Ensure that the Accountable Person records registered on the Platform accurately reflect your organisation's actual governance structure.",
              ].map((item) => <li key={item}>{item}</li>)}
            </ul>
          </Row>
          <Row title="4. Certification Marks: Critical">
                  <p>
                    The AIC Certification Marks are registered trademarks of AI Integrity Certification
                    (Pty) Ltd. Their use is strictly governed by the Trust Mark Licence Agreement
                    issued at the time of certification.
                  </p>
            <ul>
              {[
                      "Only organisations and individuals with active, verified certification status may display an AIC mark.",
                      "Certified organisations must immediately remove all marks upon suspension, withdrawal, or expiry of their certificate.",
                      "The trust mark SVG issued by AIC must link to the certified organisation's registry entry at aiccertified.cloud/registry.",
                      "Modification, recolouring, or re-proportioning of any AIC mark is prohibited without prior written consent.",
                      "Misrepresentation of certification status, including use of the marks after expiry, may constitute fraud and will result in legal action.",
                    ].map((item) => <li key={item}>{item}</li>)}
            </ul>
          </Row>
          <Row title="5. Acceptable Use">
            <p>
              You may use the Platform and Services for lawful purposes related to AI governance.
              You may not:
            </p>
            <ul>
              {[
                "Submit false, misleading, or fabricated evidence in support of a certification application.",
                "Attempt to reverse-engineer, scrape, or systematically extract data from the Platform.",
                "Use automated tools to access the Platform in a manner that exceeds normal usage patterns.",
                "Interfere with or disrupt the integrity or performance of the Platform.",
                "Impersonate another organisation, practitioner, or AIC personnel.",
                "Use the Platform for any purpose that violates applicable South African law or international law.",
              ].map((item) => <li key={item}>{item}</li>)}
            </ul>
            <p>
              AIC reserves the right to suspend or permanently revoke platform access, and to
              withdraw or refuse certification, for any breach of these acceptable use obligations.
            </p>
          </Row>
          <Row title="5A. Connected Systems">
            <p>
              You may connect systems you control, such as GitHub or an AI provider account, to the
              Platform so that AIC can run automated checks against them. By connecting a system you
              confirm you are authorised to grant that access on behalf of your organisation, and you agree that:
            </p>
            <ul>
              {[
                "Access is read-only. AIC reads settings, review records, alerts, dependency lists and usage totals to run its checks, and does not change anything in a connected system.",
                "You choose the scope: which repositories the AIC GitHub app may read, and whether AI-provider usage reaches AIC through the exporter you run or through a read-only key you give AIC.",
                "A provider key you give AIC is stored encrypted, used only to read usage for your organisation, and deleted when you disconnect. You remain responsible for creating, rotating and revoking it with the provider.",
                "You can disconnect at any time from the Platform, and uninstall the AIC app from GitHub at any time. Results already recorded remain part of your organisation's record.",
                "Automated checks are evidence towards controls. They are not a certification decision, a legal opinion, or a guarantee that a connected system is secure.",
                "AIC depends on third-party interfaces it does not control. If a provider changes or withdraws one, a check may stop running until AIC adapts; AIC will show it as “could not check” rather than as passing.",
              ].map((item) => <li key={item}>{item}</li>)}
            </ul>
          </Row>
          <Row title="6. Intellectual Property">
            <p>
              All content on this website and Platform, including the AIC methodology, standard,
              assessment and scoring materials, is
              the proprietary intellectual property of AI Integrity Certification (Pty) Ltd.
            </p>
            <p>
              The <strong>Declaration of Algorithmic Rights</strong> is published under Creative Commons
              Attribution 4.0 International (CC BY 4.0). You may freely use, adapt, and republish
              it with attribution to AIC. The Declaration is separate from, and does not include,
              AIC&apos;s proprietary assessment methodology.
            </p>
            <p>
              Nothing in these Terms transfers any intellectual property rights to you. You may
              not reproduce, distribute, or create derivative works from AIC&apos;s proprietary
              materials without prior written consent.
            </p>
          </Row>
          <Row title="7. Disclaimer of Warranties">
            <p>
              AIC provides its website and Platform on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis.
              We make no warranties, express or implied, regarding the accuracy, completeness,
              or fitness for a particular purpose of any content. AIC certification does not
              constitute a warranty that a certified organisation&apos;s AI systems are free from
              error or bias; it certifies that named, accountable human oversight exists and is
              functioning.
            </p>
          </Row>
          <Row title="8. Limitation of Liability">
            <p>
              To the maximum extent permitted by South African law, AIC shall not be liable for
              any indirect, incidental, special, consequential, or punitive damages arising from
              your use of the Platform or Services, or from any decision made, or not made,
              in reliance on an AIC Integrity Score or certification outcome.
            </p>
            <p>
              AIC&apos;s total liability for any direct claim shall not exceed the fees paid by the
              affected party for the specific service giving rise to the claim.
            </p>
          </Row>
          <Row title="9. Suspension and Termination">
            <p>
              AIC may suspend or terminate your access to the Platform or withdraw certification at any time, with or without notice, for:
            </p>
            <ul>
              {[
                "Breach of these Terms or the Assessment Agreement.",
                "Submission of false, misleading, or fabricated information.",
                "Failure to pay fees when due.",
                "Non-compliance with annual renewal obligations.",
                "Material deterioration in governance standards verified through a re-assessment.",
              ].map((item) => <li key={item}>{item}</li>)}
            </ul>
            <p>
              Upon termination, your obligations regarding certification marks (Section&nbsp;4)
              survive and remain binding.
            </p>
          </Row>
          <Row title="10. Governing Law and Disputes">
            <p>
              These Terms are governed by and construed in accordance with the laws of the
              Republic of South Africa. You irrevocably submit to the exclusive jurisdiction of
              the courts in South Africa for the resolution of any dispute arising from these
              Terms or your use of the Platform.
            </p>
            <p>
              Before commencing legal proceedings, both parties agree to attempt to resolve any
              dispute through good-faith negotiation for a period of 30 days from written notice
              of the dispute.
            </p>
          </Row>
          <Row title="11. Changes to These Terms">
            <p>
              We reserve the right to modify these Terms at any time. We will provide at least
              14 days&apos; notice of material changes to registered platform users via email.
              Continued use of the Services after the effective date constitutes acceptance of
              the revised Terms.
            </p>
          </Row>
          <Row title="12. Contact">
                  <p>Legal enquiries: AI Integrity Certification (Pty) Ltd, South Africa</p>
                  <a href={`mailto:${CONTACT_EMAIL}`}>
                    {CONTACT_EMAIL}
                  </a>
                  <p>
                    For general enquiries and platform support, use the contact form at
                    aiccertified.cloud/contact.
                  </p>
          </Row>
        </section>
      </div>
    </div>
  );
}
