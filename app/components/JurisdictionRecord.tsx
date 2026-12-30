import Link from "next/link";
import type { CountryRegulation } from "@/app/data/regulatory-data";
import Duty from "@/app/components/Duty";
import JurisdictionFrameworks from "@/app/components/JurisdictionFrameworks";
import JurisdictionStandardLayer from "@/app/components/JurisdictionStandardLayer";
import Row from "@/app/components/Row";
import { shortDate } from "@/lib/dates";
import "@/app/components/page.css";
import "@/app/components/record.css";

/** A policy update as both callers already shape it. */
export interface RecordUpdate {
  slug: string;
  title: string;
  date: string;
  tag?: string;
}

/**
 * The full regulatory record for one jurisdiction, inside .aic-page.
 *
 * The page at /regulatory-map/<slug> and the map's opened country both render
 * this, so there is one version of what a regulator requires. It reads in the
 * order a reader's questions arrive: what the law asks, duty by duty, with
 * where each meets the AIC standard; then when, who enforces it and where to
 * check us; then every AIC framework that applies here; then what
 * certification itself would ask.
 *
 * Deliberately free of server-only imports so a client component can use it.
 */
export default function JurisdictionRecord({ j, updates }: { j: CountryRegulation; updates: RecordUpdate[] }) {
  return (
    <>
      <section className="block" aria-labelledby="law-title">
        <div className="intro">
          <h2 id="law-title">{j.framework}</h2>
          <p>
            Administered by {j.authority}.
            {j.detail && <> Beside each duty is where it meets the AIC standard. That pairing is AIC&apos;s reading, not legal advice.</>}
          </p>
        </div>

        {j.detail ? (
          <ol className="duties">
            {j.detail.obligations.map((o, i) => (
              <Duty key={i} text={o} coverage={j.detail?.coverage?.[i] ?? null} />
            ))}
          </ol>
        ) : (
          /* The honest state. Most jurisdictions sit here, and saying so is
             better than padding the page out to look like the ones that don't. */
          <div className="card state">
            <h3>Not yet mapped duty by duty</h3>
            <p>
              AIC has checked {j.name}&apos;s status, its instrument and the body that administers it
              against primary sources. We have not yet broken down what the instrument requires, so
              the frameworks below are not paired to it duty by duty either.
            </p>
            <div className="buttons">
              <Link href={`/contact?jurisdiction=${encodeURIComponent(j.name)}`} className="button">Ask us to do {j.name} next</Link>
            </div>
          </div>
        )}

        <div className="terms after">
          {j.detail && (
            <>
              <Row level={3} title="Timeline">
                <dl className="dates">
                  {j.detail.keyDates.map((d, i) => (
                    <div key={i}>
                      <dt>{d.date}</dt>
                      <dd>{d.event}</dd>
                    </div>
                  ))}
                </dl>
              </Row>
              <Row level={3} title="Who enforces it">
                <p>{j.detail.enforcement}</p>
              </Row>
            </>
          )}
          <Row level={3} title={`Checked ${shortDate(j.verifiedAt)}`}>
            <p>
              Each jurisdiction carries its own date, because one date across the whole map lets a
              stale entry hide behind a fresh one. If this looks old to you, it is old: tell us and we
              will check it again.
            </p>
            {j.detail && j.detail.sources.length > 0 && (
              <ul>
                {j.detail.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a>
                  </li>
                ))}
              </ul>
            )}
            <div className="buttons">
              <a href={`/compliance-measures/${j.pdfSlug}.pdf`} className="button">Download the draft compliance measures</a>
            </div>
          </Row>
        </div>
      </section>

      {updates.length > 0 && (
        <section className="block" aria-labelledby="changed-title">
          <div className="intro">
            <h2 id="changed-title">What changed</h2>
          </div>
          <div className="thirds">
            {updates.map((u) => (
              <Link key={u.slug} href={`/policy/${u.slug}`} className="card">
                <span className="words">
                  <strong>{u.title}</strong>
                  <span>{shortDate(u.date)}{u.tag ? `, ${u.tag}` : ""}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <JurisdictionFrameworks j={j} />

      <JurisdictionStandardLayer j={j} />

      {/* The commercial line. One block, after the useful part, and careful
          not to imply certification equals compliance. */}
      <section className="block closing" aria-labelledby="stand-title">
        <h2 id="stand-title">Where do you stand?</h2>
        <div>
          <p>
            AIC Aware is a free self-check against the five Algorithmic Rights. It is not a legal
            compliance check and no certification follows from it. It tells you which of your own
            governance controls are missing.
          </p>
          <div className="buttons">
            <Link href="/aware" className="button gold">Take the AIC Aware check</Link>
          </div>
        </div>
      </section>
    </>
  );
}
