import Link from "next/link";
import Tag from "@/app/components/Tag";
import "@/app/components/page.css";

/**
 * Not found: a
 * plain statement and the places people most often meant to go.
 */
const PLACES = [
  { href: "/platform", label: "The platform", note: "Your AI estate, kept on the record" },
  { href: "/standard", label: "The standard", note: "All 44 requirements, published" },
  { href: "/aware", label: "AIC Aware", note: "The free ten-minute self-assessment" },
  { href: "/regulatory-map", label: "Regulatory map", note: "AI regulation, country by country" },
  { href: "/about", label: "About AIC", note: "Who we are and why AIC exists" },
  { href: "/certification", label: "Certification", note: "What an assessment covers, and who decides" },
];

export default function NotFound() {
  return (
    <div className="aic-page inner">
      <section className="opening short">
        <div className="say">
          <Tag>Page not found</Tag>
          <div>
            <h1>There is nothing at this address</h1>
            <div>
              <p>
                It may have moved, or the link was mistyped. If a link on our own site brought you here,{" "}
                <Link href="/contact">tell us</Link> and we will fix it.
              </p>
              <div className="buttons">
                <Link href="/" className="button gold">Go to the home page</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="paper">
        <div className="block thirds" style={{ marginTop: 0 }}>
          {PLACES.map((p) => (
            <Link key={p.href} href={p.href} className="card">
              <span className="words">
                <strong>{p.label}</strong>
                <span>{p.note}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
