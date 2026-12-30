import type { ReactNode } from "react";
import Link from "next/link";
import Record from "@/app/registry/Record";
import { CONTACT_EMAIL } from "@/lib/contact";
import { shortDate } from "@/lib/dates";
import type { RegistryListing, VerificationResult } from "@/lib/registry";
import { ACCREDITATION_NOTICE } from "@/lib/registry-notice";

/** What the certificate says about itself. */
const details = (l: RegistryListing, since?: string): [string, string][] => [
  ["Organisation", l.organisation],
  ["Standard", l.standard],
  ["Division", l.division],
  ["Scope", l.scope],
  ["Systems in scope", l.scopeSystems.join(", ")],
  ["Issued", shortDate(l.issued)],
  ["Expires", shortDate(l.expires)],
  [`${l.status} since`, shortDate(since ?? "")],
];

/** The answer for one certificate ID, for every outcome and not just the good one. */
export default function CertificateResult({ certId, result }: { certId: string; result: VerificationResult }) {
  const base = { tag: "Certificate lookup", id: certId };

  if (result.outcome === "listed") {
    const l = result.listing;
    return (
      <Frame>
        <Record {...base} tone="good" title={l.status.replace(" — ", ", ")} rows={details(l)} note={ACCREDITATION_NOTICE}>
          <p>
            AIC confirms this certificate. {l.organisation} holds AIC certification with the scope
            and validity shown here.
          </p>
          {l.remediationNote && <p className="remedy">{l.remediationNote}</p>}
        </Record>
      </Frame>
    );
  }

  if (result.outcome === "not-current") {
    const l = result.listing;
    return (
      <Frame>
        <Record {...base} tone="bad" title={l.status} rows={details(l, l.since)} note={ACCREDITATION_NOTICE}>
          <p>
            This certificate exists on the register but is not currently valid. AIC does not delete
            certificates. Status history stays visible, so a change of status can always be seen
            rather than quietly disappearing.
          </p>
          <Report certId={certId} />
        </Record>
      </Frame>
    );
  }

  if (result.outcome === "unavailable") {
    // Deliberately not "no record". Answering a verification query with a false
    // negative during an outage would undermine the one thing this route is for.
    return (
      <Frame>
        <Record {...base} tone="unknown" title="Verification temporarily unavailable">
          <p>
            We can&apos;t reach the register right now, so we can&apos;t confirm or deny this
            certificate. This is a fault on our side and says nothing about the certificate itself.
            Please try again shortly.
          </p>
        </Record>
      </Frame>
    );
  }

  // register-empty and no-record both end here, with wording matched to which
  // is true: an empty register is a different statement from a bad ID.
  return (
    <Frame>
      <Record {...base} tone="bad" title="No record">
        <p>
          AIC has no certificate on record matching this ID.
          {result.outcome === "register-empty" &&
            " No certifications have been issued yet. The register opens with our founding cohort, currently forming."}
        </p>
        <Report certId={certId} />
      </Record>
    </Frame>
  );
}

function Frame({ children }: { children: ReactNode }) {
  return (
    <div className="aic-page inner register">
      {children}
      <div className="paper">
        <section className="block offer first plain" aria-labelledby="list-title">
          <h2 id="list-title">Looking for the full list of certified organisations?</h2>
          <div className="buttons">
            <Link href="/registry" className="button solid">View the public registry</Link>
            <Link href="/verify" className="button">Check another certificate</Link>
          </div>
        </section>
      </div>
    </div>
  );
}

function Report({ certId }: { certId: string }) {
  return (
    <>
      <p>
        If an organisation presented this ID as an AIC certification, that claim cannot be
        confirmed. Please report it. This is how the register polices itself.
      </p>
      <div className="buttons">
        <a
          href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Unverifiable AIC certificate ID: ${certId}`)}`}
          className="button gold"
        >
          Report this ID
        </a>
      </div>
    </>
  );
}
