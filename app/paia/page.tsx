import type { Metadata } from "next";
import Link from "next/link";
import Row from "@/app/components/Row";
import Tag from "@/app/components/Tag";
import "@/app/components/page.css";
import { pageMetadata, SITE_URL, breadcrumbLd } from "@/lib/seo";
import { CONTACT_EMAIL } from "@/lib/contact";

export const metadata: Metadata = pageMetadata({
  path: "/paia",
  title: "PAIA manual",
  description: "AI Integrity Certification's manual under section 51 of the Promotion of Access to Information Act: the records we hold, how to request them, the fees, and your remedies.",
  cardKicker: "Access to information",
});

/**
 * PAIA manual, under section 51 of the Promotion of Access to Information Act
 * 2 of 2000, as amended by POPIA, and the Regulations relating to the
 * Promotion of Access to Information, 2021.
 *
 * The processing details mirror the privacy policy, so the two must change
 * together. Fees are the Information Regulator's published private body
 * fees. Review this page whenever the company's records, systems or officers
 * change, and at least once a year.
 */

const UPDATED = "14 Oct 2026";

export default function PaiaManual() {
  const ld = [
    { "@context": "https://schema.org", "@type": "WebPage", name: "PAIA manual", url: `${SITE_URL}/paia`, dateModified: "2026-10-14", publisher: { "@id": `${SITE_URL}/#organization` } },
    breadcrumbLd([{ name: "Home", path: "/" }, { name: "PAIA manual", path: "/paia" }]),
  ];
  return (
    <div className="aic-page inner">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="opening short">
        <div className="say">
          <Tag>Access to information</Tag>
          <div>
            <h1>PAIA manual</h1>
            <div>
              <p>
                Prepared under section 51 of the Promotion of Access to Information Act 2 of 2000 (PAIA), as
                amended by the Protection of Personal Information Act 4 of 2013 (POPIA). It explains which
                records AI Integrity Certification (Pty) Ltd holds and how to ask for them.
              </p>
              <p>Last updated {UPDATED}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="paper">
        <section className="block terms" aria-label="The manual">
          <Row id="about" title="1. About this manual">
          <p>
            PAIA gives everyone the right to request access to records held by a private body where the record is required to exercise or protect a right. This manual sets out the records AI Integrity Certification (Pty) Ltd (&ldquo;AIC&rdquo;) holds, how to request them, what it costs, and what you can do if a request is refused. It also describes how AIC processes personal information, as section 51 requires since POPIA came into force.
          </p>
          </Row>
          <Row id="company" title="2. Company and Information Officer">
          <dl className="entries">
            <div><dt>Company</dt><dd>AI Integrity Certification (Pty) Ltd</dd></div>
            <div><dt>Address</dt><dd>15 Smit Street, Johannesburg, Gauteng, 2000, South Africa</dd></div>
            <div><dt>Website</dt><dd>aiccertified.cloud</dd></div>
            <div><dt>Information Officer</dt><dd>Zander Wilken, Chief Executive Officer</dd></div>
            <div><dt>Deputy Information Officer</dt><dd>Albert von Ronge, Chief Financial and Operating Officer</dd></div>
            <div><dt>Email for requests</dt><dd><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></dd></div>
          </dl>
          </Row>
          <Row id="guide" title="3. The Information Regulator&apos;s guide">
          <p>
            The Information Regulator publishes a guide, under section 10 of PAIA, on how to use the Act to exercise your rights. It is available from the Information Regulator&apos;s website, <a href="https://inforegulator.org.za">inforegulator.org.za</a>, and a copy can be inspected at AIC&apos;s address during office hours on request.
          </p>
          </Row>
          <Row id="available" title="4. Records available without a request">
          <p>The following are available on this website, free of charge, without a formal request:</p>
          <ul>
            <li>The <Link href="/standard">AIC standard</Link> and its requirements</li>
            <li>The <Link href="/registry">public register</Link> of certified organisations, and certificate and badge verification</li>
            <li>The <Link href="/privacy">privacy policy</Link>, <Link href="/terms">terms of use</Link>, <Link href="/impartiality">impartiality statement</Link> and <Link href="/disclosures">disclosures</Link>, including accreditation status</li>
            <li>This manual</li>
          </ul>
          </Row>
          <Row id="legislation" title="5. Records kept under other laws">
          <p>AIC keeps records as required by, among others, the following laws, where they apply to it:</p>
          <ul>
            <li>Companies Act 71 of 2008</li>
            <li>Income Tax Act 58 of 1962 and Tax Administration Act 28 of 2011</li>
            <li>Value-Added Tax Act 89 of 1991</li>
            <li>Basic Conditions of Employment Act 75 of 1997 and Labour Relations Act 66 of 1995</li>
            <li>Unemployment Insurance Act 63 of 2001 and Skills Development Levies Act 9 of 1999</li>
            <li>Protection of Personal Information Act 4 of 2013</li>
            <li>Electronic Communications and Transactions Act 25 of 2002</li>
          </ul>
          </Row>
          <Row id="records" title="6. Records we hold">
          <dl className="entries">
            {[
              ["Company records", "Incorporation documents, the share register, minutes and resolutions, and statutory returns."],
              ["Financial records", "Accounting records, invoices, banking records, tax records and financial statements."],
              ["Client records", "Agreements, correspondence, onboarding information and the records of each client's use of the AIC platform."],
              ["Assessment records", "Evidence submitted for assessment, assessors' working papers, findings, decisions, certificates and appeals."],
              ["The public register", "Certification status, certificate numbers and validity dates of certified organisations."],
              ["Platform and security records", "System logs, access records, the hash-chained audit log and security incident records."],
              ["Supplier and partner records", "Agreements, data processing agreements and correspondence with suppliers and partners."],
              ["Personnel records", "Employment and contractor agreements, payroll and records of training, where applicable."],
              ["Website and enquiry records", "Contact form submissions, newsletter subscriptions and, if you allowed it, analytics data."],
            ].map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          </Row>
          <Row id="processing" title="7. How we process personal information">
          <p><strong>Purposes.</strong> To assess and certify organisations against the AIC standard, to provide the AIC platform, to maintain the public register and verification service, to answer enquiries, to meet legal and regulatory duties, and to run the business.</p>
          <p><strong>Who and what.</strong> Accountable persons and certification contacts at client organisations (names, job titles, professional credentials, work contact details); people named in evidence clients submit for assessment; practitioner candidates (education, examination and competency records); website visitors and people who contact us; suppliers, partners and personnel. The full categories are listed in the <Link href="/privacy">privacy policy</Link>. AIC does not seek to collect special personal information.</p>
          <p><strong>Recipients.</strong> Independent assessors assigned to an assessment; infrastructure and analytics providers under data processing agreements; an accreditation body, if AIC becomes accredited; and authorities where the law requires it. AIC does not sell personal information.</p>
          <p><strong>Information sent outside South Africa.</strong> Some of AIC&apos;s cloud and analytics providers process information on infrastructure outside South Africa. Where they do, AIC relies on the safeguards section 72 of POPIA allows, such as binding agreements that give protection substantially similar to POPIA.</p>
          <p><strong>Security.</strong> Encryption of data in transit and of stored credentials, separation of each client&apos;s data, role-based access with multi-factor authentication, and a tamper-evident audit log. More is set out on the <Link href="/security">security page</Link>.</p>
          </Row>
          <Row id="request" title="8. How to request a record">
          <ol>
            <li>Complete Form 2, the request for access to a record, prescribed by the Regulations relating to the Promotion of Access to Information, 2021. It is available from the Information Regulator&apos;s website or from AIC on request.</li>
            <li>Send it to the Information Officer at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or by hand to AIC&apos;s address, with proof of identity.</li>
            <li>Describe the record clearly enough to identify it, say how you want access (a copy, inspection, or electronic form), and identify the right you want to exercise or protect and why the record is needed for it.</li>
            <li>If you are requesting on behalf of someone else, include proof of the capacity in which you do so.</li>
            <li>Pay the request fee (section 9). AIC will tell you if an access fee or deposit applies before it does the work.</li>
          </ol>
          <p>AIC will decide on a request within 30 days of receiving it, and may extend that once by up to 30 days in the circumstances section 57 of PAIA allows, telling you why. To ask for your own personal information, or to correct it, you can also use the process in the <Link href="/privacy">privacy policy</Link>.</p>
          </Row>
          <Row id="fees" title="9. Fees">
          <p>The fees are those the Information Regulator prescribes for private bodies:</p>
          <dl className="entries">
            {[
                  ["Request fee, payable by every requester", "R140.00"],
                  ["Photocopy or printed copy, per A4 page", "R2.00"],
                  ["Copy on a flash drive or CD you provide", "R40.00"],
                  ["Copy on a CD provided by AIC", "R60.00"],
                  ["Transcription of an audio record, per A4 page", "R24.00"],
                  ["Search and preparation, per hour after the first hour", "R145.00, to a maximum of R435.00"],
                ].map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <p>If the search and preparation is expected to take more than six hours, AIC may ask for a deposit of one third of the access fee. A requester asking only for their own personal information pays no request fee.</p>
          </Row>
          <Row id="refusal" title="10. Grounds for refusal">
          <p>AIC may, and in some cases must, refuse access on the grounds set out in Chapter 4 of Part 3 of PAIA. These include protecting the privacy of a third party who is a natural person; a third party&apos;s commercial information or information supplied in confidence, which covers evidence clients submit for assessment; the safety of individuals and property; records privileged from production in legal proceedings; and AIC&apos;s own commercial information, research or confidential information. Where part of a record can be released, AIC will release that part.</p>
          </Row>
          <Row id="remedies" title="11. If you are not satisfied">
          <p>
            AIC has no internal appeal procedure under PAIA. If a request is refused, or you disagree with a fee or an extension, you may, within 180 days, complain to the Information Regulator or apply to a court.
          </p>
          <p>
            Information Regulator: Woodmead North Office Park, 54 Maxwell Drive, Woodmead, Johannesburg, 2191. Email <a href="mailto:enquiries@inforegulator.org.za">enquiries@inforegulator.org.za</a>. Telephone 010 023 5200. Website <a href="https://inforegulator.org.za">inforegulator.org.za</a>.
          </p>
          </Row>
          <Row id="availability" title="12. Where this manual is available">
          <p>This manual is published on this website and a copy can be inspected at AIC&apos;s address during office hours. AIC reviews it at least once a year, and whenever its records, systems or Information Officer change.</p>
          </Row>
        </section>
      </div>
    </div>
  );
}
