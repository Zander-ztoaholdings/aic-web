'use client';
import { GENERAL_EMAIL, PARTNERS_EMAIL } from "@/lib/contact";

import Link from "next/link";
import React, { Suspense, useState, ChangeEvent, FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import Row from "@/app/components/Row";
import Tag from "@/app/components/Tag";
import { trackLead } from "@/lib/analytics";
import "@/app/components/page.css";
import "@/app/components/company.css";

// These named a credential scheme (CAEL / SAIGS / AAEP) and an ISO/IEC 42001
// certification offering. Both were removed from the rest of the site as
// claims AIC cannot currently back (the portals advertising them were deleted
// outright), but they survived here, still being offered to anyone filling in
// the form. Descriptions now say only what AIC can stand behind. The final
// taxonomy is a commercial decision, not a technical one.
const enquiryTypes = [
  { value: "Corporate Certification", label: "Certification", description: "Having your organisation assessed against the AIC standard" },
  { value: "Platform", label: "The platform", description: "A walk-through, or a question about the workspace" },
  { value: "Workshops & Training", label: "Workshops", description: "Industry workshops mapped to the framework you already use" },
  { value: "Regulatory Coverage", label: "Regulatory map", description: "Ask us to prioritise or correct a jurisdiction" },
  { value: "Partnership / Media", label: "Partnership or press", description: "Insurers, industry bodies, researchers, vendors and journalists" },
  { value: "General Enquiry", label: "Something else", description: "Any other question or feedback" },
];

// useSearchParams requires a Suspense boundary in the App Router; without one
// the whole route is forced dynamic and the build complains.
// The heading and introduction render on the server, outside the Suspense
// boundary: inside it, the whole page was client-only and search engines saw
// a page with no heading at all.
export default function ContactPage() {
  return (
    <div className="aic-page inner">
      <section className="opening short">
        <div className="say">
          <Tag>Contact</Tag>
          <div>
            <h1>Talk to AIC</h1>
            <p>
              About certification, the platform, a workshop, the regulatory map, or working together.
              Every enquiry is read by a person, and you will hear back by email.
            </p>
          </div>
        </div>
      </section>

      <div className="paper">
        <div className="block write">
          <aside>
            <dl>
              <div>
                <dt>General enquiries</dt>
                <dd><a href={`mailto:${GENERAL_EMAIL}`}>{GENERAL_EMAIL}</a></dd>
              </div>
              <div>
                <dt>Partnerships</dt>
                <dd><a href={`mailto:${PARTNERS_EMAIL}`}>{PARTNERS_EMAIL}</a></dd>
              </div>
              <div>
                <dt>Office</dt>
                <dd>15 Smit Street, Johannesburg, Gauteng, 2000, South Africa</dd>
              </div>
            </dl>
          </aside>
          <Suspense fallback={<div style={{ minHeight: "60vh" }} />}>
            <ContactForm />
          </Suspense>
        </div>

        <section id="partners" className="block" aria-labelledby="partners-title">
          <div className="intro">
            <h2 id="partners-title">Working with AIC</h2>
            <p>
              No partner can influence whether anyone is certified. The{" "}
              <Link href="/impartiality">impartiality statement</Link> sets out how we keep it that way, and
              the <Link href="/partners">partner programme</Link> sets out the terms.
            </p>
          </div>
          <div className="terms">
            <Row level={3} title="Insurers and brokers">
              <p>Whether verified accountability for AI decisions carries underwriting signal.</p>
              <p><Link href="/insurers">What we offer insurers</Link></p>
            </Row>
            <Row level={3} title="Industry bodies">
              <p>
                Mapping AI onto the frameworks your members already use, as the{" "}
                <Link href="/frameworks">industry frameworks</Link> do.
              </p>
            </Row>
            <Row level={3} title="Researchers and journalists">
              <p>The standard, the regulatory map and the evidence behind them.</p>
            </Row>
            <Row level={3} title="Technology vendors">
              <p>
                Connecting your product to the <Link href="/platform#compliance">platform</Link> as a source
                of evidence.
              </p>
            </Row>
          </div>
        </section>
      </div>
    </div>
  );
}

function ContactForm() {
  const params = useSearchParams();
  // Arriving from "Ask us to prioritise <country>" on the regulatory map.
  const jurisdiction = params.get("jurisdiction")?.slice(0, 60) ?? "";
  // Arriving from a specific page rather than the nav — the empathy scorer on
  // the homepage, or the "challenge a requirement" call on /standard. Preseeds
  // the enquiry so someone who arrives mid-thought does not restart from a
  // blank form, which is where warm intent goes to die.
  const enquiry = params.get("enquiry") ?? params.get("topic") ?? "";

  const PRESETS: Record<string, { type: string; message: string }> = {
    empathy: {
      type: "Corporate Certification",
      message:
        "I'd like AIC to score our adverse customer communications against the Empathy Rubric.",
    },
    standard: {
      type: "General Enquiry",
      message: "I have a challenge to one of the published requirements: ",
    },
    partnership: { type: "Partnership / Media", message: "" },
    insurer: {
      type: "Partnership / Media",
      message: "I work for an insurer and would like to talk about testing whether AIC's record carries underwriting signal.",
    },
    platform: { type: "Platform", message: "" },
    healthcare: { type: "Corporate Certification", message: "We would like to hear when AIC's healthcare programme opens in Q2 2027." },
    intake: { type: "Corporate Certification", message: "We would like to join the founding cohort." },
  };
  const preset = PRESETS[enquiry];

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    jobTitle: "",
    country: jurisdiction,
    enquiryType: jurisdiction
      ? "Regulatory Coverage"
      : preset?.type ?? "",
    message: jurisdiction
      ? `Please prioritise ${jurisdiction} on the regulatory map.`
      : preset?.message ?? "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          company: formData.company,
          jobTitle: formData.jobTitle,
          country: formData.country,
          enquiryType: formData.enquiryType,
          message: formData.message,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Something went wrong");
      }

      trackLead(formData.enquiryType);
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="card state" role="status">
        <h2>Message received</h2>
        <p>Thank you, {formData.firstName}. A person at AIC reads every enquiry and will reply by email.</p>
        <div className="buttons">
          <button
            type="button"
            className="button"
            onClick={() => {
              setSubmitted(false);
              setFormData({ firstName: "", lastName: "", email: "", company: "", jobTitle: "", country: "", enquiryType: "", message: "" });
            }}
          >
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  const text = (name: "firstName" | "lastName" | "email" | "company" | "jobTitle" | "country", label: string, autoComplete: string) => (
    <label>
      <span>{label}</span>
      <input
        name={name}
        type={name === "email" ? "email" : "text"}
        autoComplete={autoComplete}
        value={formData[name]}
        onChange={handleChange}
        required
      />
    </label>
  );

  return (
    <form onSubmit={handleSubmit} className="card form">
      <div role="group" aria-label="What are you looking for?">
        <span>What are you looking for?</span>
        <div className="choices">
          {enquiryTypes.map((type) => (
            <label key={type.value}>
              <input
                type="radio"
                name="enquiryType"
                value={type.value}
                checked={formData.enquiryType === type.value}
                onChange={handleChange}
                required
              />
              <span>{type.label}</span>
              <small>{type.description}</small>
            </label>
          ))}
        </div>
      </div>
      <div className="pair">
        {text("firstName", "First name", "given-name")}
        {text("lastName", "Last name", "family-name")}
        {text("email", "Work email", "email")}
        {text("company", "Organisation", "organization")}
        {text("jobTitle", "Job title", "organization-title")}
        {text("country", "Country", "country-name")}
      </div>
      <label>
        <span>Message<small> (optional)</small></span>
        <textarea name="message" rows={4} value={formData.message} onChange={handleChange} />
      </label>

      {error && <p role="alert" className="problem">{error}</p>}

      <div className="send">
        <button type="submit" disabled={loading} className="button solid">{loading ? "Sending" : "Send enquiry"}</button>
        <p>
          We use your details only to answer this enquiry. See the <Link href="/privacy">privacy notice</Link>.
        </p>
      </div>
    </form>
  );
}
