import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AicMark from "@/app/components/AicMark";
import Row from "@/app/components/Row";
import Tag from "@/app/components/Tag";
import "@/app/components/page.css";
import "@/app/components/company.css";
import { pageMetadata, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/about",
  title: "About AIC: who we are and why we exist",
  description: "An independent certification body for AI accountability, founded in Johannesburg in 2026: who runs it, why it exists and where it stands.",
  cardTitle: "Who is behind AI Integrity Certification",
  cardKicker: "About AIC",
});

/**
 * /about, October 2026. LinkedIn visitors arrive asking who is behind this,
 * and the site had no answer. Everything here is either a fact about AIC or
 * a fact the founders gave; where something is not true yet (accreditation,
 * a certified client) the page says so rather than leaving the reader to
 * infer it.
 */

const PEOPLE = [
  {
    name: "Zander Wilken",
    role: "Co-founder and Chief Executive Officer",
    photo: "/team/zander-wilken.jpg",
    linkedin: "https://www.linkedin.com/in/zander-wilken-b81349323/",
    answersFor: ["The AIC standard and its development", "The AIC platform", "Client relationships", "Information Officer under POPIA and PAIA"],
    bio: "Driven, principled and commercially minded, Zander founded AIC on the conviction that when systems make decisions about people, people must remain accountable. He leads the company's strategy, client relationships and the development of the AIC platform, turning South Africa's POPIA requirements into a practical, verifiable standard for organisations that rely on algorithmic decision systems.",
  },
  {
    name: "Albert von Ronge",
    role: "Co-founder, Chief Financial and Operating Officer",
    photo: "/team/albert-von-ronge.jpg",
    linkedin: "https://www.linkedin.com/in/albert-von-r%C3%B6nge-15754528b",
    answersFor: ["Finance and the financial model", "Contracts and commercial agreements", "Operations, day to day"],
    bio: "Structured in his approach and with a sharp eye for detail, Albert oversees AIC's finance, operations and commercial agreements. As the founder of Ronge Dental Management, a practice management company built on HPCSA-compliant service agreements, he brings first-hand experience of working within a tightly regulated professional environment.",
  },
];


/** How AIC itself is held to account, each with where to check it. */
const CHECKS = [
  { title: "A published standard", text: "Every requirement an organisation is assessed against is public, and anyone can challenge one.", href: "/standard", label: "Read the standard" },
  { title: "A public register", text: "Who holds a certificate, and whether it is valid, can be checked without asking the organisation.", href: "/registry", label: "Search the register" },
  { title: "Impartiality, in writing", text: "Tools on one side, assessment on the other, and the rules that keep them apart.", href: "/impartiality", label: "The impartiality statement" },
  { title: "What is not true yet", text: "AIC is not yet accredited and has certified no one yet. The disclosures say so, and say what is under way.", href: "/disclosures", label: "Our disclosures" },
];

export default function AboutPage() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: `${SITE_URL}/about`,
    about: { "@id": `${SITE_URL}/#organization` },
    mainEntity: PEOPLE.map((p) => ({ "@type": "Person", name: p.name, jobTitle: p.role, image: `${SITE_URL}${p.photo}`, sameAs: [p.linkedin], worksFor: { "@id": `${SITE_URL}/#organization` } })),
  };

  return (
    <div className="aic-page inner">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <section className="opening">
        <div className="say">
          <Tag>About AIC</Tag>
          <div>
            <h1>Someone should answer for the decision</h1>
            <p>
              AI Integrity Certification is an independent certification body for AI accountability,
              founded in Johannesburg in 2026. We certify that a named person remains accountable for
              the automated decisions that matter, and we publish the result so anyone can check it.
            </p>
          </div>
        </div>
        <div className="mark">
          <AicMark />
        </div>
      </section>

      <div className="paper">
        <section className="block offer first plain" aria-labelledby="why-title">
          <h2 id="why-title">Why AIC exists</h2>
          <div>
            <p>
              More and more of the decisions that shape people&apos;s lives, who gets credit, a job, a claim
              paid, are made or shaped by systems nobody in the organisation can fully explain. South
              African law already says a person may not be subject to a decision based solely on automated
              processing without safeguards, and that they may ask how it was reached. Very few
              organisations can show who answers for those decisions.
            </p>
            <p>
              AIC exists to make that answerable. We publish a standard of 44 requirements, assess
              organisations against it, and keep a public register anyone can check without asking the
              organisation itself.
            </p>
          </div>
        </section>

        {/* What each founder answers for: AIC keeps to its own standard. */}
        <section className="block" aria-labelledby="founders">
          <div className="intro">
            <h2 id="founders">The founders</h2>
            <p>We ask every organisation to name who answers for what. So here is who answers for what at AIC.</p>
          </div>
          <div className="people">
            {PEOPLE.map((p) => (
              <article key={p.name} className="person">
                <Image src={p.photo} alt={`Portrait of ${p.name}`} width={200} height={200} quality={90} className="portrait" />
                <div className="who">
                  <div>
                    <h3>{p.name}</h3>
                    <p>{p.role}</p>
                  </div>
                </div>
                <div>
                  <h4>Answers for</h4>
                  <ul>
                    {p.answersFor.map((a) => <li key={a}>{a}</li>)}
                  </ul>
                  <p className="bio">{p.bio}</p>
                </div>
                <a href={p.linkedin} target="_blank" rel="noopener noreferrer" className="more">{p.name.split(" ")[0]} on LinkedIn</a>
              </article>
            ))}
          </div>
        </section>

        <section className="block" aria-labelledby="account-title">
          <div className="intro">
            <h2 id="account-title">How AIC is held to account</h2>
            <p>
              A certification body that asks to be trusted has already lost the argument. These are the
              things you can check about us without speaking to us.
            </p>
          </div>
          <div className="terms">
            {CHECKS.map((c) => (
              <Row key={c.title} level={3} title={c.title}>
                <p>{c.text}</p>
                <p><Link href={c.href}>{c.label}</Link></p>
              </Row>
            ))}
          </div>
          <p className="note">
            AI Integrity Certification (Pty) Ltd, 15 Smit Street, Johannesburg, Gauteng, 2000, South Africa.
          </p>
          <div className="buttons">
            <Link href="/contact" className="button solid">Contact us</Link>
            <Link href="/paia" className="button">PAIA manual</Link>
            <a href="https://www.linkedin.com/company/ai-integrity-certification/" target="_blank" rel="noopener noreferrer" className="button">AIC on LinkedIn</a>
          </div>
        </section>
      </div>
    </div>
  );
}
