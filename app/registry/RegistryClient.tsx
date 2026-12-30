"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import Tag from "@/app/components/Tag";
import VerifyForm from "@/app/verify/VerifyForm";
import { shortDate } from "@/lib/dates";
import type { RegistryListing } from "@/lib/registry";
import { ACCREDITATION_NOTICE } from "@/lib/registry-notice";
import "@/app/components/page.css";
import "./register.css";

const statusBands = [
  {
    label: "Certified",
    detail: "Active certification in good standing. Full listing.",
  },
  {
    label: "Certified, Provisional",
    detail: "Listed with a 90-day remediation notation.",
  },
  {
    label: "Suspended, revoked, withdrawn or expired",
    detail:
      "Status history stays visible. Certificates are never silently removed, and each shows the date its status changed.",
  },
];

export default function RegistryClient({
  entries,
  children,
}: {
  /** null means the register could not be reached, and is deliberately shown
   *  differently from an empty register (see the page comment). */
  entries: RegistryListing[] | null;
  /** The AIC Aware lookup. Apart, because a badge is never a certificate. */
  children: ReactNode;
}) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const filtered = (entries ?? []).filter(
    (e) => e.organisation.toLowerCase().includes(q) || e.certId.toLowerCase().includes(q)
  );

  return (
    <div className="aic-page inner register">
      <section className="opening">
        <div className="say">
          <Tag>Public register</Tag>
          <div>
            <h1>Public Registry</h1>
            <p>
              The register of organisations that hold AIC certification. It makes a certification
              claim checkable, by anyone, in seconds.
            </p>
          </div>
        </div>
        <div className="sheet">
          <Tag>Verify a certificate</Tag>
          <div>
            <VerifyForm />
          </div>
          <p>
            Holding a badge that links here, not a listing itself, is what a certified organisation
            can show.
          </p>
        </div>
      </section>

      <div className="paper">
        <section className="block" aria-labelledby="register-title">
          <div className="intro">
            <h2 id="register-title">Certified organisations</h2>
          </div>
          {entries === null ? (
            /* Outage. Never render this as "no organisation is certified",
               which would be a false statement rather than an empty one. */
            <div className="card state">
              <h3>The register can&apos;t be reached right now.</h3>
              <p>
                This is a temporary fault on our side, not a statement about any certificate. Please
                try again shortly, or <Link href="/verify">verify a specific certificate ID</Link>.
              </p>
            </div>
          ) : entries.length === 0 ? (
            <div className="card state">
              <h3>No organisation holds AIC certification yet.</h3>
              <p>
                The register opens with the first organisation AIC certifies. Each entry will show the
                organisation, its certificate, Division, status, scope and how long it is valid.
              </p>
              <div className="buttons">
                <Link href="/certification" className="button solid">How certification works</Link>
                <Link href="/disclosures#accreditation" className="button">Read AIC&apos;s accreditation status</Link>
              </div>
            </div>
          ) : (
            <>
              <input
                type="search"
                className="search"
                aria-label="Search the register by organisation name or certificate ID"
                placeholder="Search by organisation or certificate ID"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              {filtered.length === 0 ? (
                <div className="card state">
                  <p>
                    No entry matches &ldquo;{query}&rdquo;. If an organisation gave you a certificate
                    ID, <Link href="/verify">check it here</Link>.
                  </p>
                </div>
              ) : (
                <ul className="entries">
                  {filtered.map((e) => <Entry key={e.certId} entry={e} />)}
                </ul>
              )}
            </>
          )}
        </section>

        <section className="block bands" aria-labelledby="bands-title">
          <div className="intro">
            <h2 id="bands-title">How to read a registry status</h2>
            <p>
              The registry never shows a numeric score. A separate instrument, the{" "}
              <Link href="/ai-governance-index">AI Governance Index</Link>, handles scoring. Status is
              deliberately simple: certified, provisional, or not.
            </p>
          </div>
          <div className="thirds">
            {statusBands.map((band) => (
              <div key={band.label} className="card">
                <h3>{band.label}</h3>
                <p>{band.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {children}
      </div>
    </div>
  );
}

function Entry({ entry }: { entry: RegistryListing }) {
  const facts: [string, string][] = [
    ["Certificate", entry.certId],
    ["Division", entry.division],
    ["Standard", entry.standard],
    ["Issued", shortDate(entry.issued)],
    ["Expires", shortDate(entry.expires)],
    ["Since", shortDate(entry.since ?? "")],
    ["Scope", entry.scope],
    ["Systems in scope", entry.scopeSystems.join(", ")],
  ];
  return (
    <li className="card entry">
      <div className="who">
        <div className={entry.status.startsWith("Certified") ? "good" : "bad"}>
          <Tag>{entry.status.replace(" — ", ", ")}</Tag>
          <h3>{entry.organisation}</h3>
          {entry.remediationNote && <p className="remedy">{entry.remediationNote}</p>}
        </div>
        <Link href={`/verify/${encodeURIComponent(entry.certId)}`} className="button">Verify this certificate</Link>
      </div>
      <div>
        <dl className="facts">
          {facts.map(([name, value]) =>
            value ? (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{value}</dd>
              </div>
            ) : null
          )}
        </dl>
        <p className="note" style={{ marginTop: 24 }}>{ACCREDITATION_NOTICE}</p>
      </div>
    </li>
  );
}
