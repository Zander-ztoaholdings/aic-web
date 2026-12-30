"use client";
import { CONTACT_EMAIL } from "@/lib/contact";

import { useState, type FormEvent } from "react";
import { workshopIndustries } from "@/app/data/workshops-data";

/**
 * Workshop enquiry intake.
 *
 * The page previously ended on "tell us your industry and team size" above a
 * button to the general contact form, which asks for neither, so the two
 * facts needed to answer a workshop enquiry were the two we did not collect,
 * and every reply had to start by asking for them.
 *
 * Deliberately logistics only: industry, size, format, timing. Nothing here
 * asks what the organisation's AI governance looks like. Workshops teach and
 * do not assess, and an intake form that started profiling a prospect's
 * compliance posture would be the first crack in the firewall that keeps AIC
 * able to certify them later.
 *
 * Posts to /api/contact, so a workshop enquiry lands in the same durable path
 * as everything else (Postgres, then an email to a human, then Notion) and
 * reports success only if something durable accepted it.
 */

const TEAM_SIZES = ["Under 10", "10 to 25", "25 to 50", "50 to 150", "150+"];
const FORMATS = ["On-site", "Remote", "Either"];
const TIMEFRAMES = ["Within a month", "This quarter", "Next quarter", "Just exploring"];

export default function WorkshopIntake({ industrySlug }: { industrySlug: string }) {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    organization: "",
    role: "",
    teamSize: "",
    format: "",
    timeframe: "",
    message: "",
  });
  const [industry, setIndustry] = useState(industrySlug);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const [notified, setNotified] = useState(false);

  // Keeps following the tab selection until the visitor overrides it themselves.
  const [touchedIndustry, setTouchedIndustry] = useState(false);
  const effectiveIndustry = touchedIndustry ? industry : industrySlug;

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const ready =
    form.firstName.trim() &&
    form.lastName.trim() &&
    form.email.trim() &&
    form.organization.trim() &&
    form.teamSize;

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!ready || state === "sending") return;
    setState("sending");
    setError("");

    const label =
      workshopIndustries.find((w) => w.slug === effectiveIndustry)?.label ??
      effectiveIndustry;

    // Workshop specifics travel in the message rather than as new columns:
    // they are the content of the enquiry, not a new kind of record.
    const message = [
      `Workshop enquiry: ${label}`,
      `Team size: ${form.teamSize}`,
      form.format && `Preferred format: ${form.format}`,
      form.timeframe && `Timing: ${form.timeframe}`,
      form.message && `\n${form.message}`,
    ]
      .filter(Boolean)
      .join("\n");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: form.firstName,
          lastName: form.lastName,
          email: form.email,
          organization: form.organization,
          role: form.role,
          enquiryType: "Workshops & Training",
          message,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data?.success === false) {
        throw new Error(
          data?.error ??
            `We couldn't record that. Please email ${CONTACT_EMAIL} directly.`
        );
      }
      setNotified(data?.notified === true);
      setState("sent");
    } catch (err) {
      setState("error");
      setError(
        err instanceof Error
          ? err.message
          : `Something went wrong. Please email ${CONTACT_EMAIL}.`
      );
    }
  }

  if (state === "sent") {
    return (
      <div className="card state" role="status">
        <h3>We have it</h3>
        <p>
          {notified
            ? "Your enquiry is recorded and Zander has been told. You will hear from him directly, usually within two working days."
            : "Your enquiry is recorded. Zander will reply directly, usually within two working days."}
        </p>
      </div>
    );
  }

  const text = (key: "firstName" | "lastName" | "email" | "organization" | "role", label: string, optional = false) => (
    <label>
      <span>{label}{optional && <small> (optional)</small>}</span>
      <input
        type={key === "email" ? "email" : "text"}
        required={!optional}
        value={form[key]}
        onChange={(e) => set(key, e.target.value)}
      />
    </label>
  );

  return (
    <form onSubmit={onSubmit} className="card form">
      <label>
        <span>Which session</span>
        <select
          value={effectiveIndustry}
          onChange={(e) => {
            setTouchedIndustry(true);
            setIndustry(e.target.value);
          }}
        >
          {workshopIndustries.map((w) => <option key={w.slug} value={w.slug}>{w.label}</option>)}
        </select>
      </label>

      <Choice label="How many people" note="(required)" options={TEAM_SIZES} value={form.teamSize} onPick={(v) => set("teamSize", v)} />
      <Choice label="Format" options={FORMATS} value={form.format} onPick={(v) => set("format", v)} />
      <Choice label="Timing" options={TIMEFRAMES} value={form.timeframe} onPick={(v) => set("timeframe", v)} />

      <div className="pair">
        {text("firstName", "First name")}
        {text("lastName", "Last name")}
        {text("email", "Work email")}
        {text("organization", "Organisation")}
      </div>
      {text("role", "Your role", true)}
      <label>
        <span>Anything specific you want covered<small> (optional)</small></span>
        <textarea rows={3} value={form.message} onChange={(e) => set("message", e.target.value)} />
      </label>

      {state === "error" && <p role="alert" className="problem">{error}</p>}

      <div className="send">
        <button type="submit" disabled={!ready || state === "sending"} className="button solid">
          {state === "sending" ? "Sending" : "Send enquiry"}
        </button>
        <p>We use your details only to reply. You will not be added to a mailing list.</p>
      </div>
    </form>
  );
}

function Choice({ label, note, options, value, onPick }: {
  label: string;
  note?: string;
  options: string[];
  value: string;
  onPick: (v: string) => void;
}) {
  return (
    <div role="group" aria-label={label}>
      <span>{label}{note && <small> {note}</small>}</span>
      <div className="buttons">
        {options.map((o) => (
          <button key={o} type="button" aria-pressed={value === o} onClick={() => onPick(o)} className={`button${value === o ? " solid" : ""}`}>
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}
