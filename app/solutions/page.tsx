import type { Metadata } from "next";
import Link from "next/link";
import Tag from "@/app/components/Tag";
import { pageMetadata, SITE_URL, breadcrumbLd } from "@/lib/seo";
import { SOLUTIONS } from "@/app/data/solutions";
import "@/app/components/page.css";
import "./solutions.css";

export const metadata: Metadata = pageMetadata({
  path: "/solutions",
  title: "AI accountability by industry",
  description: "Where AI decides in hiring, lending, insurance, engineering, software and healthcare, the rules that already apply, and how to show who answers for each decision.",
  cardKicker: "Solutions",
});

/** Every industry page, with what AI decides there. */
export default function SolutionsIndex() {
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "AI accountability by industry",
      url: `${SITE_URL}/solutions`,
      mainEntity: { "@type": "ItemList", itemListElement: SOLUTIONS.map((s, n) => ({ "@type": "ListItem", position: n + 1, name: s.name, url: `${SITE_URL}/solutions/${s.slug}` })) },
    },
    breadcrumbLd([{ name: "Home", path: "/" }, { name: "Solutions", path: "/solutions" }]),
  ];
  return (
    <div className="aic-page inner solutions">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <section className="opening short">
        <div className="say">
          <Tag>Solutions</Tag>
          <div>
            <h1>Wherever AI decides, someone answers for it</h1>
            <p>
              The decisions AI makes differ by industry, and so do the rules that already apply. What
              stays the same is the question every regulator, board and customer asks: who answered
              for this one?
            </p>
          </div>
        </div>
      </section>

      <div className="paper">
        <div className="block thirds">
          {SOLUTIONS.map((s) => (
            <Link key={s.slug} href={`/solutions/${s.slug}`} className="card industry">
              <Tag>{s.status ? `${s.status.label} in ${s.status.note}` : "Open now"}</Tag>
              <h2>{s.name}</h2>
              <p className="long">{s.lede}</p>
              <p className="brief">{s.short}</p>
              <ul>
                {s.decisions.slice(0, 3).map((d) => <li key={d.title}>{d.title}</li>)}
              </ul>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
