import Link from "next/link";
import Tag from "@/app/components/Tag";
import VerifyForm from "./VerifyForm";
import "@/app/components/page.css";
import "../registry/register.css";

export default function VerifyIndexPage() {
  return (
    <div className="aic-page inner register">
      <section className="opening">
        <div className="say">
          <Tag>Verify</Tag>
          <div>
            <h1>Verify a certificate</h1>
            <p>
              Every AIC badge links to this page. Enter the certificate ID printed on a badge, or
              scan its QR code, to confirm what it does, and doesn&apos;t, claim.
            </p>
          </div>
        </div>
        <div className="sheet">
          <Tag>Certificate lookup</Tag>
          <VerifyForm />
        </div>
      </section>

      <div className="paper">
        <section className="block offer first plain" aria-labelledby="source-title">
          <h2 id="source-title">Confirmed at source, not taken on trust</h2>
          <div>
            <p>
              This confirms a certificate&apos;s status directly from AIC&apos;s records, never from
              the organisation presenting it. If an organisation cites AIC certification without a
              certificate ID you can verify here, that claim cannot be confirmed.
            </p>
            <div className="buttons">
              <Link href="/registry" className="button">View the public registry</Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
