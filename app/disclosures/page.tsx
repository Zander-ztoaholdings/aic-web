"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Row from "@/app/components/Row";
import Safeguards from "@/app/components/Safeguards";
import Tag from "@/app/components/Tag";
import { CONTACT_EMAIL } from "@/lib/contact";
import { scrollElementToTop } from "@/lib/scroll";
import "@/app/components/page.css";
import "./disclosures.css";

// The newest dated item on the page. Change it when the content changes.
const LAST_UPDATED = "20 Oct 2026";

// Each of these states something the tabs below support.
const POSITION = [
  ["Accreditation", "Not yet"],
  ["Certificates issued", "None yet"],
  ["The standard", "Published in full"],
  ["Impartiality statement", "Version 2.0"],
];

const TABS = [
  ["impartiality", "Impartiality"],
  ["accreditation", "Accreditation status"],
  ["directory", "Public register"],
  ["appeals", "Appeals"],
] as const;
type TabId = (typeof TABS)[number][0];

const APPLICATION = [
  { date: "12 June 2026", text: "Application forms submitted to UKAS, the United Kingdom Accreditation Service. UKAS is AIC's primary accreditation path." },
  { date: "8 July 2026", text: "UKAS returned an indicative pre-estimate covering application, pre-assessment, initial assessment and the surveillance cycle." },
  { date: "July 2026, current position", text: "AIC has deliberately paused progression. Accreditation requires witnessed assessments of live certification work, which means real clients being audited in real conditions. We do not have those yet, so an assessment now would be assessing an empty schedule. UKAS confirmed in writing that this sequencing is the right one and that progressing once live certification activity exists places AIC in a stronger position." },
];

const APPEAL_STEPS = [
  { title: "Submit appeal", time: "Within 30 days of the decision" },
  { title: "Acknowledgement", time: "Within 5 business days" },
  { title: "Review by an assessor not involved in the original decision", time: "30 to 45 days" },
  { title: "Final decision", time: "Within 60 days of submission" },
];

export default function DisclosuresPage() {
  const [tab, setTab] = useState<TabId>("impartiality");
  const tabsRef = useRef<HTMLDivElement>(null);

  // Links across the site, the footer's included, point at
  // /disclosures#accreditation. The tabs are state, so the hash has to choose
  // the tab, and there is no element with that id to scroll to.
  useEffect(() => {
    const applyHash = () => {
      const found = TABS.find(([id]) => `#${id}` === window.location.hash);
      if (!found) return;
      setTab(found[0]);
      requestAnimationFrame(() => scrollElementToTop(tabsRef.current));
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, []);

  return (
    <div className="aic-page inner disclosures">
      <section className="opening">
        <div className="say">
          <Tag>Governance and disclosures</Tag>
          <div>
            <h1>Public disclosures and compliance</h1>
            <p>
              AIC maintains full transparency regarding our methodology, impartiality, certified
              organisations, and appeals processes.
            </p>
          </div>
        </div>
        <dl className="numbers-in-brief">
          {POSITION.map(([name, value]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="paper">
        <div className="block" ref={tabsRef}>
          <div role="tablist" aria-label="Disclosures" className="buttons tabs">
            {TABS.map(([id, label]) => (
              <button
                key={id}
                type="button"
                role="tab"
                id={`tab-${id}`}
                aria-selected={tab === id}
                aria-controls="panel"
                onClick={() => setTab(id)}
                className={`button${tab === id ? " solid" : ""}`}
              >
                {label}
              </button>
            ))}
          </div>

          <div role="tabpanel" id="panel" key={tab} aria-labelledby={`tab-${tab}`}>
            {tab === "impartiality" && <Impartiality />}
            {tab === "accreditation" && <Accreditation />}
            {tab === "directory" && <Directory />}
            {tab === "appeals" && <Appeals />}
          </div>
        </div>

        <section className="block closing" aria-labelledby="questions-title">
          <h2 id="questions-title">Questions about our processes?</h2>
          <div>
            <p>
              Write to us about impartiality, accreditation or appeals, and one of the founders will
              answer.
            </p>
            <div className="buttons">
              <Link href="/contact" className="button gold">Write to us</Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function Impartiality() {
  return (
    <>
      <div className="intro">
        <div>
          <h2>Statement of Impartiality and Independence</h2>
          <p className="note">Last updated: {LAST_UPDATED}</p>
        </div>
        <p>
          AI Integrity Certification (Pty) Ltd (AIC) operates as an independent, third-party
          certification body. We maintain strict impartiality in all certification activities and do
          not provide consultancy services to organisations seeking certification.
        </p>
      </div>
      <div className="terms">
        <Row level={3} title="Conflicts of interest">
          <p>AIC does <strong>not</strong> provide any of the following services to organisations it certifies:</p>
          <ul>
            <li>Management system implementation consulting</li>
            <li>Internal audit services</li>
            <li>Risk assessment design or execution</li>
            <li>Policy or procedure development</li>
            <li>Training that designs, reviews or implements an organisation&apos;s controls</li>
          </ul>
        </Row>
        <Row level={3} title="Tools and certification">
          <p>
            The AIC platform is a tool. Using it neither raises nor lowers an organisation&apos;s
            chance of certification, which is decided only against the published standard, by
            assessors who treat evidence the same way wherever it came from.
          </p>
        </Row>
        <Row level={3} title="Reporting concerns">
          <p>
            If you believe AIC has violated its impartiality commitments, you may report concerns
            confidentially to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
        </Row>
        {/* No separate policy document exists yet, and this says so. */}
        <Row level={3} title="The full statement">
          <p>
            The full statement, with the conflict of interest prohibitions, declaration obligations
            and how it is reviewed, is at{" "}
            <Link href="/impartiality">the Statement of Impartiality</Link>. A separate formal policy
            document is being prepared as part of the management-system work required for
            accreditation; when it exists it will be published and dated.
          </p>
        </Row>
      </div>
      <div className="intro second">
        <h2>Independence safeguards</h2>
        <p>
          Each safeguard below is marked with what it actually is today. A commitment we have made
          and a mechanism that is already running are different things, and a certification body that
          blurs them has no business grading anyone else.
        </p>
      </div>
      <Safeguards level={3} />
    </>
  );
}

function Accreditation() {
  return (
    <>
      <div className="intro">
        <h2>AIC is not yet accredited</h2>
        <p>
          No accreditation body has yet assessed AIC. We are not accredited by UKAS, SANAS, DAkkS or
          any other signatory of the IAF multilateral arrangement, and no certificate AIC issues
          today carries accredited status. Anyone deciding whether to rely on us should know that
          first, which is why it is the first line on this page.
        </p>
      </div>
      <div className="terms">
        <Row level={3} title="What this means if you are considering certification">
          <p>
            Until AIC is accredited, every client is certified by an unaccredited body, and should
            treat the certificate on that basis. The first audits are the witnessed activity that
            accreditation requires, so certifying early is not a discount on rigour, it is the
            evidence base the accreditation is built from. We would rather state that plainly than
            sell a badge whose standing we have overstated.
          </p>
        </Row>
        <Row level={3} title="The scheme we are pursuing">
          <p>
            AIC&apos;s application to UKAS is for accreditation as a certification body for{" "}
            <strong>ISO/IEC 42001</strong>, the AI management system standard. A body that certifies
            management systems is assessed against <strong>ISO/IEC 17021-1</strong>, and for AI
            management systems also against <strong>ISO/IEC 42006</strong>, which adds requirements
            specific to auditing AI. Accreditation, once granted, would cover ISO/IEC 42001
            certificates. It would not on its own cover certification against the AIC standard, which
            is AIC&apos;s own published scheme and is unaccredited.
          </p>
        </Row>
        <Row level={3} title="Where the application stands">
          <ol>
            {APPLICATION.map((a) => <li key={a.date}><strong>{a.date}.</strong> {a.text}</li>)}
          </ol>
        </Row>
        <Row level={3} title="Other bodies engaged">
          <p>
            SANAS, the South African National Accreditation System, has been engaged and the
            conversation is open but has not progressed to assessment. DAkkS in Germany was
            approached and has not responded. Neither is an accreditation, and we list them so the
            picture is complete rather than flattering.
          </p>
        </Row>
      </div>
    </>
  );
}

function Directory() {
  return (
    <div className="intro">
      <h2>Public register</h2>
      <div>
        <p>
          No organisation currently holds AIC certification. When one does, it appears on the public
          register, where anyone can check whether a certificate is current without asking the
          organisation that holds it.
        </p>
        <div className="buttons">
          <Link href="/registry" className="button solid">Search the register</Link>
          <Link href="/verify" className="button">Verify a certificate</Link>
        </div>
      </div>
    </div>
  );
}

function Appeals() {
  return (
    <>
      <div className="intro">
        <h2>Appeals and dispute resolution</h2>
        <div>
          <p>
            Fair, transparent process for challenging certification decisions. No appeals have been
            filed yet.
          </p>
          <div className="buttons">
            <a href={`mailto:${CONTACT_EMAIL}?subject=Appeal`} className="button solid">Email an appeal</a>
          </div>
        </div>
      </div>
      <div className="terms">
        <Row level={3} title="Grounds for appeal">
          <p>You may file an appeal if you believe:</p>
          <ul>
            <li>A certification decision was based on incorrect or incomplete information</li>
            <li>The assessment process did not follow AIC&apos;s published procedures</li>
            <li>There was a conflict of interest or bias in the assessment team</li>
            <li>The certification decision is inconsistent with international standards</li>
          </ul>
        </Row>
        {/* Undertakings, not a running process: no certificate has been issued. */}
        <Row level={3} title="Appeal process timeline">
          <p>
            These are the intervals AIC commits to. No appeal has been filed, because no certificate
            has been issued, so none of them has yet been tested in practice.
          </p>
          <ol>
            {APPEAL_STEPS.map((a) => <li key={a.title}><strong>{a.title}.</strong> {a.time}</li>)}
          </ol>
        </Row>
        <Row level={3} title="How to file an appeal">
          <p>
            Email <a href={`mailto:${CONTACT_EMAIL}?subject=Appeal`}>{CONTACT_EMAIL}</a> with the
            certificate number (if applicable), a detailed description of the grounds for appeal,
            supporting documentation, and your contact information.
          </p>
        </Row>
        <Row level={3} title="Recent appeals activity">
          <p>
            Appeals filed and their outcomes will be reported here, anonymised per confidentiality
            requirements. No appeals have been filed yet.
          </p>
        </Row>
      </div>
    </>
  );
}
