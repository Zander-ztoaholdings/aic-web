import Link from "next/link";
import { getNews } from "@/lib/news";
import { SITE_URL, breadcrumbLd } from "@/lib/seo";
import Tag from "@/app/components/Tag";
import NewsList, { NewsSignup } from "./NewsList";
import "@/app/components/page.css";
import "./news.css";

const COPY = {
  all: { kicker: "News", h1: "AI regulation and accountability, as it happens", lede: "Policy updates on AI law in South Africa and beyond, each with its primary source, and analysis from AIC on what they mean for the people who answer for automated decisions.", path: "/news" },
  policy: { kicker: "Policy updates", h1: "AI policy updates, with their sources", lede: "Regulatory and standards developments affecting accountable AI. Each entry states its primary source. We do not assert a deadline we have not read in the instrument itself.", path: "/policy" },
  article: { kicker: "Analysis", h1: "Analysis on AI accountability", lede: "Writing from AIC on AI accountability, certification practice and regulation, from POPIA section 71 to the EU AI Act.", path: "/articles" },
} as const;

/** The page behind /news, /policy and /articles: one design, one list. */
export default async function NewsHub({ kind }: { kind: "all" | "policy" | "article" }) {
  const news = await getNews();
  const items = news ?? [];
  const scoped = kind === "all" ? items : items.filter((i) => i.kind === kind);
  const c = COPY[kind];

  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: c.h1,
      description: c.lede,
      url: `${SITE_URL}${c.path}`,
      inLanguage: "en-ZA",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: scoped.slice(0, 30).map((i, n) => ({ "@type": "ListItem", position: n + 1, url: `${SITE_URL}${i.href}`, name: i.title })),
      },
    },
    breadcrumbLd(kind === "all" ? [{ name: "Home", path: "/" }, { name: "News", path: "/news" }] : [{ name: "Home", path: "/" }, { name: "News", path: "/news" }, { name: c.kicker, path: c.path }]),
  ];

  return (
    <div className="aic-page inner news">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="opening short">
        <div className="say">
          <Tag>
            {kind === "all" ? c.kicker : <span><Link href="/news">News</Link> / {c.kicker}</span>}
          </Tag>
          <div>
            <h1>{c.h1}</h1>
            <p>{c.lede}</p>
          </div>
        </div>
      </section>

      <div className="paper">
        <section className="block" aria-label={c.kicker}>
          <NewsList items={scoped} initialKind={kind} lockKind={kind !== "all"} unavailable={news === null} />
        </section>

        <NewsSignup />

        <nav className="block" aria-labelledby="more-title">
          <div className="intro">
            <h2 id="more-title">Read further</h2>
          </div>
          <div className="thirds">
            {[
              { href: "/guides", title: "Guides", text: "The questions we are asked most, answered in full." },
              { href: "/regulatory-map", title: "Where the law stands", text: "Updates record what changed. The regulatory map records the current position in each country we track." },
              { href: "/glossary", title: "Words we use", text: "Automated decision, human in the loop, conformity assessment and the rest, defined plainly." },
            ].map((x) => (
              <Link key={x.href} href={x.href} className="card">
                <span className="words">
                  <strong>{x.title}</strong>
                  <span>{x.text}</span>
                </span>
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </div>
  );
}
