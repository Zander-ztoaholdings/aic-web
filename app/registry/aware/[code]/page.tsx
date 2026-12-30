import Link from "next/link";
import type { Metadata } from "next";
import Record from "../../Record";
import { shortDate } from "@/lib/dates";
import { normaliseBadgeCode, verifyBadge } from "@/lib/aware-platform";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ code: string }> }): Promise<Metadata> {
  const { code } = await params;
  return {
    title: `AIC Aware badge ${normaliseBadgeCode(decodeURIComponent(code)) ?? ""}, AIC Public Registry`,
    robots: { index: false },
  };
}

// An AIC Aware badge's entry in the public registry, and where every embedded
// badge links to. Answers one question, is this badge real and current, from
// the platform that issued it, on every request. Kept in its own section of the
// registry: AIC Aware is self-declared, and is never listed among certified
// organisations.
export default async function VerifyBadgePage({ params }: { params: Promise<{ code: string }> }) {
  const { code: raw } = await params;
  const code = normaliseBadgeCode(decodeURIComponent(raw));
  const badge = code ? await verifyBadge(code) : "not-found";

  const answer =
    badge === null
      ? { tone: "unknown" as const, title: "Verification is temporarily unavailable", sub: "This is an outage, not a result. Please try again shortly." }
      : badge === "not-found"
        ? { tone: "bad" as const, title: "No badge with this code", sub: "AIC has not issued an AIC Aware badge with this code. If you saw it on a website, it is not genuine." }
        : badge.status === "valid"
          ? { tone: "good" as const, title: "Valid AIC Aware badge", sub: "Issued by AIC to a registered organisation, on a declaration by a named accountable person." }
          : badge.status === "expired"
            ? { tone: "bad" as const, title: "This badge has expired", sub: "AIC Aware badges are valid for twelve months. This one has not been renewed." }
            : { tone: "bad" as const, title: "This badge has been revoked", sub: badge.revocationReason ?? "It is no longer valid." };
  const found = badge !== null && badge !== "not-found" ? badge : null;

  return (
    <div className="aic-page inner register">
      <Record
        tag="Public register, AIC Aware"
        tone={answer.tone}
        title={answer.title}
        id={found?.code ?? code ?? "Badge"}
        rows={
          found
            ? [
                ["Organisation", found.organisation],
                ["Issued", shortDate(found.issuedAt)],
                [found.status === "expired" ? "Expired" : "Valid until", shortDate(found.expiresAt)],
                ["Accountable person", found.accountablePersonNamed ? "Named on the declaration" : "-"],
                ["Question set", found.questionSetVersion],
              ]
            : []
        }
        note="AIC Aware is a self-declaration. It is not AIC Certified and has not been independently audited."
      >
        <p>{answer.sub}</p>
      </Record>

      <div className="paper">
        <section className="block offer first plain" aria-labelledby="declared-title">
          <h2 id="declared-title">Declared, not certified</h2>
          <div>
            <p>
              AIC Aware is a self-declaration. It is not AIC Certified and has not been independently
              audited. Certified organisations appear on the public registry.
            </p>
            <div className="buttons">
              <Link href="/registry" className="button solid">Public registry</Link>
              <Link href="/registry/aware" className="button">AIC Aware directory</Link>
              <Link href="/aware/badge-rules" className="button">Badge rules</Link>
              <Link href="/aware" className="button">Take the free AIC Aware self-check</Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
