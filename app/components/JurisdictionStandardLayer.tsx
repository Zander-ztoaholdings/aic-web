"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Row from "@/app/components/Row";
import Tag from "@/app/components/Tag";
import { shortDate } from "@/lib/dates";
import type { CountryRegulation } from "@/app/data/regulatory-data";
import { DIVISION_PROFILES } from "@/app/data/divisions";
import {
  requirements,
  RIGHTS,
  requirementsForDivision,
  countByRight,
  STANDARD_VERSION,
  STANDARD_ISSUED,
  type RightCode,
} from "@/app/data/requirements-data";

const RIGHT_ORDER: RightCode[] = ["HU", "EX", "EM", "CO", "TR"];

/**
 * What AIC's own standard asks of an organisation operating in this
 * jurisdiction.
 *
 * WHY THIS IS THE STANDARD AND NOT THE SECTOR REGULATION.
 *
 * The obvious thing to put beside a country is "what the law requires of banks
 * here, of hospitals here, of insurers here". AIC has not done that research
 * for any of the twenty-eight jurisdictions on the map, and a body whose entire
 * position is that unbacked claims should be catchable cannot be the one
 * publishing them. What AIC does own, in full and in public, is its own
 * requirement matrix: forty-four requirements across five Divisions, already
 * published at /standard.
 *
 * So this answers a question that is genuinely answerable: given how your
 * organisation actually uses AI, this is what certification would ask of you,
 * and over there is what the law separately requires. The two are deliberately
 * kept apart. Certification is not compliance, and the disclaimer at the bottom
 * is not boilerplate: it is the distinction the whole scheme rests on.
 */
export default function JurisdictionStandardLayer({
  j,
}: {
  j: CountryRegulation;
}) {
  // Division 3 (Reviewed) is the default because it is the most common shape
  // of the problem (an AI making operational decisions with humans reviewing
  // patterns), not because it is a recommendation.
  const [division, setDivision] = useState(3);

  const profile = DIVISION_PROFILES.find((d) => d.division === division);
  const applicable = useMemo(() => requirementsForDivision(division), [division]);
  const byRight = useMemo(() => countByRight(division), [division]);
  const flagships = useMemo(
    () => applicable.filter((r) => r.flagship),
    [applicable]
  );

  const most = Math.max(...RIGHT_ORDER.map((code) => byRight[code]));

  if (!profile) return null;

  return (
    <section className="block" aria-labelledby="aic-standard">
      <div className="intro">
        <h2 id="aic-standard">What AIC certification would ask of you here</h2>
        <p>
          {j.framework} is what the law says. The AIC standard is a separate question, and it does not
          change at the border. Pick how your organisation uses AI.
        </p>
      </div>

      {/* A Division is a mode of operation, not an industry. */}
      <div className="buttons picker" role="tablist" aria-label="AIC Division">
        {DIVISION_PROFILES.map((d) => (
          <button
            key={d.division}
            type="button"
            role="tab"
            aria-selected={d.division === division}
            onClick={() => setDivision(d.division)}
            className={d.division === division ? "button solid" : "button"}
          >
            {d.name}
          </button>
        ))}
      </div>

      <div className="division">
        <div className="face navy">
          <Tag>Division {division}</Tag>
          <div>
            <h3>{profile.name}</h3>
            <p>{profile.tagline}</p>
          </div>
        </div>
        <div className="asks">
          <p className="count">
            <strong>{applicable.length}</strong> of {requirements.length} requirements apply
          </p>
          <ul>
            {RIGHT_ORDER.map((code) => (
              <li key={code}>
                <span>{RIGHTS[code].name}</span>
                <i style={{ width: `${(byRight[code] / most) * 100}%` }} aria-hidden="true" />
                <span>{byRight[code]}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="terms after">
        <Row level={3} title="Who this is">
          <p>{profile.who}</p>
          {profile.examples && <p>{profile.examples}</p>}
          {profile.note && <p>{profile.note}</p>}
        </Row>
        {flagships.length > 0 && (
          <Row level={3} title="The ones that are hard to fake">
            <ul className="flagships">
              {flagships.map((r) => (
                <li key={r.code}>
                  <Link href={`/standard#req-${r.code}`}>{r.code}</Link> {r.text}
                </li>
              ))}
            </ul>
          </Row>
        )}
        <Row level={3} title="How it is measured">
          <p>{profile.kpi}</p>
          <p>
            Standard {STANDARD_VERSION}, issued {shortDate(STANDARD_ISSUED)}.{" "}
            <Link href="/standard">Read all {requirements.length} requirements</Link>
          </p>
        </Row>
      </div>

      {/* Said plainly, next to the law rather than in a footer, because this is
          exactly the confusion the map is most likely to create. */}
      <p className="note">
        AIC certification is not {j.name} compliance and does not establish it. Whether a certified
        organisation satisfies {j.framework} is a separate question for {j.authority}.
      </p>
    </section>
  );
}
