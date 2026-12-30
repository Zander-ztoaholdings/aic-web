"use client";

import { useState } from "react";
import Link from "next/link";
import { workshopIndustries } from "@/app/data/workshops-data";
import AicMark from "@/app/components/AicMark";
import Tag from "@/app/components/Tag";
import WorkshopIntake from "./WorkshopIntake";
import "@/app/components/page.css";
import "./workshops.css";

/**
 * Reads as a prospectus: pick your industry, see the whole syllabus at once,
 * see how a session runs, and see the line AIC keeps between teaching and
 * assessing.
 */

const HOW = [
  { title: "Scoped to the room", text: "Sessions are built for one industry and one team, on site or remote, and sized to the number of people attending." },
  { title: "Ends where you are", text: "Every session closes on South African regulation, with POPIA section 71 and what it asks of automated decisions." },
  { title: "Teaching, not advice", text: "We teach how the framework works. We do not look at your systems, score your organisation or tell you what to change." },
];

export default function WorkshopsPage() {
  const [activeSlug, setActiveSlug] = useState(workshopIndustries[0].slug);
  const active = workshopIndustries.find((w) => w.slug === activeSlug) ?? workshopIndustries[0];

  return (
    <div className="aic-page inner workshops">
      <section className="opening">
        <div className="say">
          <Tag>Workshops</Tag>
          <div>
            <h1>We teach the framework. We do not consult on it.</h1>
            <p>
              Sessions for leadership, risk and engineering teams on how AI decisioning maps onto the
              safety and governance frameworks your industry already runs on.
            </p>
            <div className="buttons">
              <a href="#enquire" className="button gold">Ask about a session for your team</a>
            </div>
          </div>
        </div>
        <div className="mark">
          <AicMark />
        </div>
      </section>

      <div className="paper">
        <section className="block" aria-labelledby="industry-title">
          <h2 id="industry-title">Choose your industry</h2>
          <div role="tablist" aria-label="Industry" className="buttons">
            {workshopIndustries.map((w) => (
              <button
                key={w.slug}
                type="button"
                role="tab"
                id={`tab-${w.slug}`}
                aria-selected={w.slug === activeSlug}
                aria-controls="syllabus"
                onClick={() => setActiveSlug(w.slug)}
                className={`button${w.slug === activeSlug ? " solid" : ""}`}
              >
                {w.label}
              </button>
            ))}
          </div>
          <div role="tabpanel" id="syllabus" aria-labelledby={`tab-${activeSlug}`} className="in-full">
            <div className="right">
              <p>{active.summary}</p>
              <p>
                <Link href={`/frameworks/${active.frameworkSlug}`}>Read the framework mapping this session teaches</Link>
              </p>
            </div>
            <ol aria-label="What the session covers">
              {active.topics.map((t, i) => (
                <li key={t}>
                  <span className="number">{String(i + 1).padStart(2, "0")}</span>
                  <p>{t}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="block" aria-labelledby="runs-title">
          <div className="intro">
            <h2 id="runs-title">How a session runs</h2>
            <p>
              Attending a workshop is not a step towards certification and has no bearing on the
              outcome of one. AIC never certifies an organisation it has advised, and keeping
              workshops to teaching is what lets it certify yours later.{" "}
              <Link href="/impartiality">The impartiality statement</Link>
            </p>
          </div>
          <ul className="thirds">
            {HOW.map((h) => (
              <li key={h.title} className="card">
                <h3>{h.title}</h3>
                <p>{h.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="enquire" className="block enquire" aria-labelledby="enquire-title">
          <div>
            <h2 id="enquire-title">Bring a session to your team</h2>
            <p>
              Tell us the industry and how many people, and you get a straight answer on format,
              length and cost rather than a discovery call.
            </p>
            <p className="note">
              We ask nothing about your AI governance here, on purpose: workshops teach and do not
              assess.
            </p>
          </div>
          <WorkshopIntake industrySlug={active.slug} />
        </section>
      </div>
    </div>
  );
}
