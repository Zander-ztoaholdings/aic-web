"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  requirements,
  requirementsForDivision,
  RIGHTS,
  TIER_MEANING,
  DIVISIONS,
  type RightCode,
  type EvidenceTier,
  type Requirement,
} from "@/app/data/requirements-data";
import { divisionProfile } from "@/app/data/divisions";
import Tag from "@/app/components/Tag";

/**
 * The standard, October 2026.
 *
 * The previous version was correct and dull: a narrow column of forty-four
 * identical cards, one right at a time. The content was never the problem.
 * The shape was, because it hid the one thing that makes a standard legible:
 * how the whole of it fits together.
 *
 * So the page now leads with the standard as a single object. Five rights as
 * five columns, every requirement a cell, each cell filled by the strongest
 * evidence it admits. Choosing a Division dims what does not apply, so the
 * reader sees their own standard take shape rather than reading a count of
 * it. Selecting a cell opens the requirement beside the map, in full. That
 * map is the page's one bold element; everything around it is quiet. The
 * strongest evidence is the darkest fill (standard.css), and the words always
 * name it too, so colour is never the only carrier.
 *
 * Below it, each right reads as a ruled list rather than a stack of cards,
 * and every requirement keeps its #req-CODE anchor, which the regulatory map
 * links to.
 */

const RIGHT_ORDER: RightCode[] = ["HU", "EX", "EM", "CO", "TR"];
const TIERS = Object.keys(TIER_MEANING) as EvidenceTier[];
// Column headings on a phone, where five full names will not fit side by side.
const SHORT: Record<RightCode, string> = { HU: "Agency", EX: "Explain", EM: "Empathy", CO: "Correct", TR: "Truth" };

const flagshipCount = requirements.filter((r) => r.flagship).length;

export default function StandardClient() {
  // null = the whole standard. A Division narrows it to what that
  // organisation would actually be assessed against.
  const [division, setDivision] = useState<number | null>(null);
  const [selected, setSelected] = useState<string>(() => requirements.find((r) => r.flagship)?.code ?? requirements[0].code);
  const [openRight, setOpenRight] = useState<RightCode>("HU");
  const panelRef = useRef<HTMLDivElement>(null);

  // #hu opens a right; #req-HU-4 opens and selects that requirement.
  useEffect(() => {
    const hash = decodeURIComponent(window.location.hash.slice(1));
    const up = hash.toUpperCase();
    if ((RIGHT_ORDER as readonly string[]).includes(up)) {
      setOpenRight(up as RightCode);
      return;
    }
    if (hash.startsWith("req-")) {
      const code = hash.slice(4).toUpperCase();
      const r = requirements.find((x) => x.code === code);
      if (r) {
        setSelected(r.code);
        setOpenRight(r.right);
        requestAnimationFrame(() => document.getElementById(`req-${r.code}`)?.scrollIntoView({ block: "center" }));
      }
    }
  }, []);

  const applies = (r: Requirement) => division === null || r.divisions.includes(division);
  const visibleCount = useMemo(() => (division === null ? requirements.length : requirementsForDivision(division).length), [division]);
  const current = requirements.find((r) => r.code === selected) ?? requirements[0];
  const profile = division ? divisionProfile(division) : undefined;

  function choose(r: Requirement) {
    setSelected(r.code);
    setOpenRight(r.right);
    // On a phone the panel sits under the map; bring it into view.
    if (window.matchMedia("(max-width: 1199px)").matches) {
      panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <>
      {/* The standard as one object */}
      <section className="block" aria-labelledby="map-title">
        <div className="intro">
          <h2 id="map-title">
            {division === null ? "The whole standard on one page" : `What Division ${division} is assessed against`}
          </h2>
          <div>
            <p>
              {division === null
                ? "Five rights, each a column. Every cell is a requirement, filled by the strongest evidence it accepts. Choose your Division to see your own standard take shape, and select any requirement to read it."
                : `${visibleCount} of ${requirements.length} requirements apply. ${profile?.tagline ?? ""}`}
            </p>
            <div role="group" aria-label="Division" className="buttons">
              <Choice on={division === null} onClick={() => setDivision(null)} label="All" count={requirements.length} />
              {[1, 2, 3, 4, 5].map((d) => (
                <Choice key={d} on={division === d} onClick={() => setDivision(d)} label={`${d} ${DIVISIONS[d]}`} count={requirementsForDivision(d).length} />
              ))}
            </div>
          </div>
        </div>

        <div className="map-and-panel">
          <div className="card">
            <div className="map">
              {RIGHT_ORDER.map((right) => {
                const all = requirements.filter((r) => r.right === right);
                const n = all.filter(applies).length;
                return (
                  <div key={right}>
                    <button type="button" className="column-name" onClick={() => setOpenRight(right)}>
                      <span className="long">{RIGHTS[right].name}</span>
                      <span className="short">{SHORT[right]}</span>
                      <small>{n === all.length ? n : `${n} of ${all.length}`}</small>
                    </button>
                    <ul>
                      {all.map((r) => (
                        <li key={r.code}>
                          <button
                            type="button"
                            onClick={() => choose(r)}
                            aria-pressed={r.code === selected}
                            aria-label={`${r.code}, ${TIER_MEANING[r.tier].label}${r.flagship ? ", hard to fake" : ""}${applies(r) ? "" : ", does not apply"}: ${r.text}`}
                            className={`cell tier-${r.tier}${applies(r) ? "" : " off"}`}
                          >
                            <span className="long">{r.code}</span>
                            <span className="short">{r.code.split("-")[1]}</span>
                            {r.flagship && <i aria-hidden="true" />}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
            <div className="legend">
              {TIERS.map((t) => (
                <span key={t}>
                  <b className={`tier-${t}`} aria-hidden="true" />
                  {TIER_MEANING[t].label}
                </span>
              ))}
              <span>
                <i aria-hidden="true" />
                Hard to fake ({flagshipCount})
              </span>
            </div>
          </div>
          <div ref={panelRef} className="panel-place">
            <ReadingPanel r={current} division={division} />
          </div>
        </div>
      </section>

      {/* How evidence is weighed */}
      <section className="block" aria-labelledby="tiers-title">
        <div className="intro">
          <h2 id="tiers-title">Paperwork cannot buy a score</h2>
          <p>
            Each requirement names the strongest evidence it admits. The best available evidence
            earns full marks, weaker evidence than you could have given earns proportionally less,
            and piling on more earns nothing extra.
          </p>
        </div>
        <ol className="tiers">
          {TIERS.map((t) => {
            const m = TIER_MEANING[t];
            const n = requirements.filter((r) => r.tier === t).length;
            return (
              <li key={t} className={`card tier-${t}`}>
                <Tag>{m.rank === 1 ? "Strongest" : m.rank === TIERS.length ? "Weakest" : `${m.rank} of ${TIERS.length}`}</Tag>
                <div>
                  <h3>{m.label}</h3>
                  <p>{m.desc}</p>
                  <p className="count">
                    {n} {n === 1 ? "requirement" : "requirements"} at best
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Read a right in full */}
      <section className="block" aria-labelledby="read-title">
        <div className="intro">
          <h2 id="read-title">Read a right in full</h2>
          <div role="tablist" aria-label="Rights" className="buttons">
            {RIGHT_ORDER.map((right) => (
              <button
                key={right}
                type="button"
                role="tab"
                id={right.toLowerCase()}
                aria-selected={openRight === right}
                onClick={() => setOpenRight(right)}
                className={`button${openRight === right ? " solid" : ""}`}
              >
                {RIGHTS[right].name}
              </button>
            ))}
          </div>
        </div>
        <div className="in-full">
          <div className="right">
            <p>{RIGHTS[openRight].blurb}</p>
            <p>
              {division === null
                ? `${requirements.filter((r) => r.right === openRight).length} requirements.`
                : `Requirements that do not apply to Division ${division} are greyed.`}
            </p>
          </div>
          <ol>
            {requirements
              .filter((r) => r.right === openRight)
              .map((r) => (
                <li key={r.code} id={`req-${r.code}`} className={`${applies(r) ? "" : "off"}${r.code === selected ? " selected" : ""}`}>
                  <button type="button" onClick={() => setSelected(r.code)}>{r.code}</button>
                  <div>
                    <p>{r.text}</p>
                    <p className="soft">Evidence: {r.evidence}</p>
                    <p className="labels">
                      <span><b className={`tier-${r.tier}`} aria-hidden="true" />{TIER_MEANING[r.tier].label}</span>
                      <span>{divisionsLabel(r.divisions)}</span>
                      {r.flagship && <span><i aria-hidden="true" />Hard to fake</span>}
                    </p>
                  </div>
                </li>
              ))}
          </ol>
        </div>
      </section>
    </>
  );
}

function divisionsLabel(ds: number[]): string {
  if (ds.length === 5) return "All Divisions";
  if (ds.length === 1) return `Division ${ds[0]} only`;
  return `Divisions ${ds.slice(0, -1).join(", ")} and ${ds[ds.length - 1]}`;
}

function Choice({ on, onClick, label, count }: { on: boolean; onClick: () => void; label: string; count: number }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={on} className={`button${on ? " solid" : ""}`}>
      {label}
      <small>{count}</small>
    </button>
  );
}

function ReadingPanel({ r, division }: { r: Requirement; division: number | null }) {
  const on = division === null || r.divisions.includes(division);
  return (
    <article aria-live="polite" className="reading">
      <div className="top">
        <Tag>{r.code}</Tag>
        <span>{RIGHTS[r.right].name}</span>
      </div>
      <p className="text">{r.text}</p>
      {r.flagship && (
        <p className="soft">
          Hard to fake. One of the {flagshipCount} requirements that test whether a control is real
          rather than merely present.
        </p>
      )}
      <dl>
        <div>
          <dt>Evidence it takes</dt>
          <dd>{r.evidence}</dd>
        </div>
        <div>
          <dt>Strongest evidence it accepts</dt>
          <dd>{TIER_MEANING[r.tier].label}</dd>
        </div>
        <div>
          <dt>Applies to</dt>
          <dd className="numbers" aria-label={divisionsLabel(r.divisions)}>
            {[1, 2, 3, 4, 5].map((d) => (
              <span key={d} title={`Division ${d}, ${DIVISIONS[d]}`} className={r.divisions.includes(d) ? "yes" : undefined}>
                {d}
              </span>
            ))}
          </dd>
        </div>
      </dl>
      {!on && <p className="no">This does not apply to Division {division}.</p>}
    </article>
  );
}
