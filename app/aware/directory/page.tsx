import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import Tag from "@/app/components/Tag";
import { listPlatformDirectory } from "@/lib/aware-platform";
import "@/app/components/page.css";
import "../aware.css";

// Server-rendered for the same reason /registry is: this list must reflect
// real data, not a build-time snapshot.
export const dynamic = "force-dynamic";

export const metadata: Metadata = pageMetadata({
  path: "/aware/directory",
  title: "AIC Aware directory",
  description: "Organisations holding a current AIC Aware badge that chose to be listed. Self-declared awareness, not certification, and labelled as such.",
  cardKicker: "AIC Aware",
});

// listPlatformDirectory() returns null when the datastore is unreachable and []
// when nobody has opted in yet — rendered differently on purpose, mirroring
// the distinction lib/registry.ts draws for the certified register (an
// outage must never read as "nobody has declared").
export default async function AwareDirectoryPage() {
  // Platform-issued badges are the directory, and only they appear here.
  // October 2026: the "Earlier declarations" list beside it showed company
  // names typed into the website's old self-check (leads marked LISTED).
  // Nothing tied those names to the organisation they name, revoking a badge
  // could not remove them because they were never badges, and test entries
  // showed in public. A certification body should not publish names it has
  // not confirmed, so the list is gone; the rows stay in leads.
  const entries = await listPlatformDirectory();
  const fmt = (iso: string) =>
    new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).replace("Sept", "Sep");

  return (
    <div className="aic-page inner aware">
      <section className="opening short">
        <div className="say">
          <Tag>AIC Aware directory</Tag>
          <div>
            <h1>Organisations that have declared</h1>
            <p>
              Everyone here holds an AIC Aware badge issued to a registered organisation, on a
              declaration by a named accountable person, and has chosen to be listed. By design,
              this list shows who has declared and when: never a score, never a risk level, never
              anything that could be mistaken for a verified result. That distinction belongs only
              to the <Link href="/registry">AIC Certified public registry</Link>.
            </p>
          </div>
        </div>
      </section>

      <div className="paper">
        <section className="block" aria-label="Directory">
          {entries === null ? (
            <div className="card state">
              <h2>The directory can&apos;t be reached right now.</h2>
              <p>This is an outage, not an empty list. Please check back shortly.</p>
            </div>
          ) : entries.length === 0 ? (
            <div className="card state">
              <h2>No organisation has chosen to be listed yet.</h2>
              <p>
                A badge is issued to an organisation that takes AIC Aware from its platform account,
                and listing here is its choice. It shows the organisation&apos;s name and the date
                of its badge, nothing more.
              </p>
            </div>
          ) : (
            <ul className="listed">
              {entries.map((e) => (
                <li key={e.code}>
                  <Link href={`/registry/aware/${e.code}`}>
                    <strong>{e.organisation}</strong>
                    <span>{e.code}</span>
                    <span>{fmt(e.issuedAt)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <div className="buttons">
            <Link href="/aware" className="button solid">Take the free assessment</Link>
            <Link href="/aware/badge-rules" className="button">Read the badge rules</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
