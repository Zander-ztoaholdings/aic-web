import Link from "next/link";
import { inSentence, type CountryRegulation } from "@/app/data/regulatory-data";
import { frameworks } from "@/app/data/frameworks-data";
import { trackedFor, industryNote, type IndustrySlug, type TrackedFramework } from "@/app/data/jurisdiction-frameworks";
import Row from "@/app/components/Row";

/**
 * Every framework AIC offers, as it meets one jurisdiction.
 *
 * AIC offers three different things, and a reader in a given country needs all
 * three in view, kept apart because they promise different things: frameworks
 * the platform tracks evidence against, the industry frameworks on
 * /frameworks, and the certification standard. See
 * app/data/jurisdiction-frameworks.ts.
 */
export default function JurisdictionFrameworks({ j }: { j: CountryRegulation }) {
  const t = trackedFor(j.id);
  const paired = j.detail?.coverage?.filter(Boolean).length ?? 0;
  const total = j.detail?.obligations.length ?? 0;

  return (
    <section className="block" aria-labelledby="aic-frameworks">
      <div className="intro">
        <h2 id="aic-frameworks">Every AIC framework that applies in {inSentence(j.name)}</h2>
        <p>There are three kinds, and they promise different things.</p>
      </div>

      <div className="terms">
        <Row level={3} title="Track in the platform" aside={<p className="under">Your evidence, mapped to each requirement</p>}>
          <FrameworkList
            title={`${j.name}’s own`}
            items={t.home}
            empty={`The platform does not track a framework specific to ${inSentence(j.name)} yet. The international ones apply.`}
          />
          <FrameworkList title="Wherever you operate" items={t.international} />
          {t.note && <p>{t.note}</p>}
          <p>
            A mapping says this evidence usually supports this requirement. It is not an auditor&apos;s
            conclusion, and tracking a framework has no bearing on AIC certification.{" "}
            <Link href="/platform#compliance">See everything the platform tracks</Link>
          </p>
        </Row>

        <Row level={3} title="Industry frameworks" aside={<p className="under">AI mapped onto the safety discipline your sector already uses</p>}>
          <dl className="industries">
            {frameworks.map((f) => (
              <div key={f.slug}>
                <dt><Link href={`/frameworks/${f.slug}`}>{f.industry}</Link></dt>
                <dd>Against {f.standardName}. {industryNote(f.slug as IndustrySlug, j.id, inSentence(j.name))}</dd>
              </div>
            ))}
          </dl>
        </Row>

        <Row level={3} title="AIC certification" aside={<p className="under">The independent audit</p>}>
          <p>
            The standard is the same in {inSentence(j.name)} as everywhere else. What changes is how much of it
            applies, which depends on how much human judgement sits between your AI and its
            decisions. <a href="#aic-standard">See what it would ask of you</a>
          </p>
          {paired > 0 && (
            <p>
              {paired === total ? `All ${total} duties above meet` : `${paired} of the ${total} duties above meet`} one or
              more of its requirements.
            </p>
          )}
        </Row>
      </div>
    </section>
  );
}

function FrameworkList({ title, items, empty }: { title: string; items: TrackedFramework[]; empty?: string }) {
  return (
    <div>
      <h4>{title}</h4>
      {items.length ? (
        <ul className="tracked">
          {items.map((f) => (
            <li key={f.key}>
              <strong>{f.name}</strong>
              <span>{f.publisher}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p>{empty}</p>
      )}
    </div>
  );
}
