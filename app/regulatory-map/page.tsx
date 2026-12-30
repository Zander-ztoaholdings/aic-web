import Link from "next/link";
import RegulatoryMap, { type MapUpdate } from "@/app/components/RegulatoryMap";
import { getPolicyUpdates } from "@/lib/notion";
import Row from "@/app/components/Row";
import Tag from "@/app/components/Tag";
import "@/app/components/page.css";
import { allJurisdictions, countriesForJurisdictions } from "@/app/data/regulatory-data";

// Metadata lives in ./layout.tsx alongside every other route's.

// The map itself is static data, but the updates attached to it are not.
export const revalidate = 300;

export default async function RegulatoryMapPage() {
  // Attach published updates to the countries they affect. This is what makes
  // the map a record rather than a snapshot: the dataset says where a
  // jurisdiction stands, and the updates say what moved it there and when.
  const data = await getPolicyUpdates(100);
  const updatesByCountry: Record<string, MapUpdate[]> = {};

  for (const update of data?.results ?? []) {
    if (!update.slug) continue; // no page to link to
    for (const code of countriesForJurisdictions(update.jurisdictions)) {
      (updatesByCountry[code] ??= []).push({
        title: update.title,
        date: update.date,
        slug: update.slug,
        tag: update.tag,
      });
    }
  }

  for (const list of Object.values(updatesByCountry)) {
    list.sort((a, b) => b.date.localeCompare(a.date));
  }

  return (
    <div className="aic-page inner">
      {/* Starts the world fetch with the document rather than after hydration.
          It is the largest thing this page needs and nothing can be drawn
          without it. */}
      <link rel="preload" href="/data/world-map.json" as="fetch" crossOrigin="anonymous" />

      <section className="opening short">
        <div className="say">
          <Tag>Regulatory map</Tag>
          <div>
            <h1>Where AI regulation stands, by country</h1>
            <div>
              <p>
                Pick a country to see its AI law, who administers it and how every AIC framework meets
                it. {allJurisdictions().length} are mapped so far. The rest stay grey on purpose: we would
                rather leave a gap visible than guess.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="paper">
        <div className="block">
          <RegulatoryMap updatesByCountry={updatesByCountry} />
        </div>

        <section className="block" aria-labelledby="use-title">
          <div className="intro">
            <h2 id="use-title">How to use this map</h2>
            <p>A general orientation guide built and maintained by AIC from public regulatory sources. It is not legal advice.</p>
          </div>
          <div className="terms">
            <Row level={3} title="Draft one, the first published version">
              <p>
                This is the first public release, and it will change. Read the primary sources before
                relying on any of it. <Link href="/contact">Tell us what is wrong or missing</Link> and it
                goes into the next draft.
              </p>
            </Row>
            <Row level={3} title="What is covered">
              <p>
                {allJurisdictions().length} jurisdictions, each carrying its own verification date. Most are
                not yet mapped to obligation level, and each page says so plainly. We add a jurisdiction
                once we have a verified reference point for it, rather than estimate one.
              </p>
            </Row>
            <Row level={3} title="The downloadable summaries">
              <p>
                These are draft documents: a starting point for your own review, not a certificate of
                compliance.
              </p>
            </Row>
          </div>
        </section>
      </div>
    </div>
  );
}
