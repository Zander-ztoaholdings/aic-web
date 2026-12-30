import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata, SITE_URL, breadcrumbLd } from "@/lib/seo";
import { CAPABILITIES, CAPABILITY_BY_SLUG } from "@/app/data/capabilities";
import { SCENES } from "@/app/data/capability-mocks";
import MockScene from "@/app/components/product/MockScene";
import { AnswersTo, PlatformClosing, ProductOpening, Questions, WorksWith } from "../parts";

export const dynamicParams = false;

export function generateStaticParams() {
  // supplier-ai-review has its own page at app/platform/supplier-ai-review.
  return CAPABILITIES.filter((c) => c.slug !== "supplier-ai-review").map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = CAPABILITY_BY_SLUG[slug];
  if (!c) return {};
  return pageMetadata({ path: `/platform/${slug}`, title: c.seoTitle, description: c.description, cardTitle: c.name, cardKicker: "The AIC platform" });
}

/**
 * One page per platform capability: the product first, then what it answers to,
 * then each thing it does with the screen doing it, then questions.
 */
export default async function CapabilityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = CAPABILITY_BY_SLUG[slug];
  if (!c) notFound();
  const scenes = SCENES[slug];

  const faqs = [
    { q: `${c.name}: what does it do?`, a: c.description },
    { q: `Which laws and standards does it help with?`, a: c.answersTo.join(". ") + "." },
    {
      q: `Does using it make AIC certification more likely?`,
      a: "No. The platform is a tool. Using it neither raises nor lowers the chance of certification, which is decided only against the published AIC standard, by assessors who treat evidence the same way wherever it came from.",
    },
  ];

  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: `AIC platform: ${c.name}`,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: c.description,
      url: `${SITE_URL}/platform/${slug}`,
      featureList: c.points.map((p) => p.title),
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    breadcrumbLd([{ name: "Home", path: "/" }, { name: "The platform", path: "/platform" }, { name: c.name, path: `/platform/${slug}` }]),
  ];

  return (
    <div className="aic-page inner">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <ProductOpening name={c.name} title={c.name} lede={c.lede} scene={scenes.hero} />

      <div className="paper">
        <AnswersTo laws={c.answersTo} />

        <section className="block" aria-labelledby="does-title">
          <div className="intro">
            <h2 id="does-title">What it does</h2>
          </div>
          <ul className="thirds">
            {c.points.map((p, i) => (
              <li key={p.title} className="card point">
                {scenes.points[i] && (
                  <div className="scene whole">
                    <MockScene mock={scenes.points[i]} compact />
                  </div>
                )}
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <Questions items={faqs} />
        <WorksWith slugs={c.related} />
        <PlatformClosing
          title="See your own AI estate on the record"
          text="A short session on your own systems, with the person who will answer for them."
        />
      </div>
    </div>
  );
}
