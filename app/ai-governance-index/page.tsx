import Link from "next/link";
import Tag from "@/app/components/Tag";
import "@/app/components/page.css";

// The AI Governance Index is the scoring instrument, deliberately separate from
// the certification register (PRD D6, §8.2): the register carries status bands
// and never a number, precisely so that scoring lives here instead.
//
// The previous version of this page did not respect that separation. It called
// itself "the public register of organisations that hold AIC certification",
// the register's job, while also rendering an "Integrity Score" column. Empty,
// that was a duplicate of /registry competing for the same search intent. With
// data in it, it would have been a register publishing scores: a live D6 breach.
//
// So this page now states what the Index is, says plainly that it has not been
// published, and points certification lookups at the register where they belong.
// The original layout is preserved in the vault under 9 - Drafts.

export default function AIGovernanceIndexPage() {
  return (
    <div className="aic-page inner">
      <section className="opening short">
        <div className="say">
          <Tag>AI Governance Index</Tag>
          <div>
            <h1>Not published yet.</h1>
            <div>
              <p>
                The Index is intended as AIC&apos;s public measure of organisational AI accountability:
                scored, comparative and separate from the certification register. It does not exist yet,
                and we would rather say so than show a page of placeholder rankings.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="paper">
        <section className="block offer first plain" aria-labelledby="separate-title">
          <h2 id="separate-title">Certification is a status. An index is a score.</h2>
          <div>
            <p>
              The certification register never shows a numeric score. Scores invite ranking pressure and
              gaming, and certification is closer to binary: an organisation either meets the
              requirements or it does not.
            </p>
            <p>
              Keeping the two apart only works if we respect it before there is any data to publish,
              which is why this page says nothing rather than borrowing the register&apos;s language.
            </p>
          </div>
        </section>

        <section className="block closing" aria-labelledby="check-title">
          <h2 id="check-title">Looking to check a certification?</h2>
          <div>
            <p>
              Certification status is published on the register, and any certificate ID can be confirmed
              directly with us.
            </p>
            <div className="buttons">
              <Link href="/registry" className="button gold">Public register</Link>
              <Link href="/verify" className="button">Verify a certificate</Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
