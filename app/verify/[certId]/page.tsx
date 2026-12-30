import type { Metadata } from "next";
import { verifyCertificate } from "@/lib/registry";
import CertificateResult from "../CertificateResult";

// The URL printed on every badge (PRD §8.4). Answers for ALL statuses, not just
// the happy path: a register that can only confirm good news is not a register.
//
// force-dynamic for the same reason as /registry: a cached "valid" for a
// certificate suspended an hour ago is precisely the failure this route exists
// to prevent.
export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ certId: string }>;
}): Promise<Metadata> {
  const { certId } = await params;
  return {
    title: `Verify ${decodeURIComponent(certId)}`,
    // Individual lookups are not search-index material; the register itself is.
    robots: { index: false, follow: true },
  };
}

export default async function VerifyCertPage({
  params,
}: {
  params: Promise<{ certId: string }>;
}) {
  const { certId } = await params;
  const decoded = decodeURIComponent(certId);
  return <CertificateResult certId={decoded} result={await verifyCertificate(decoded)} />;
}
