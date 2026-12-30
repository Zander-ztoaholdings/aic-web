import type { Metadata } from "next";
import Row from "@/app/components/Row";
import Tag from "@/app/components/Tag";
import { pageMetadata, SITE_URL, breadcrumbLd } from "@/lib/seo";
import { CAPABILITY_BY_SLUG } from "@/app/data/capabilities";
import { SCENES } from "@/app/data/capability-mocks";
import { AnswersTo, PlatformClosing, ProductOpening, Questions, WorksWith } from "../parts";

const c = CAPABILITY_BY_SLUG["supplier-ai-review"]!;

export const metadata: Metadata = pageMetadata({
  path: "/platform/supplier-ai-review",
  title: "Third-party and supplier AI risk management",
  description: "Find the suppliers whose AI decides for you, ask them about it in writing, read their documents, flag POPIA gaps and review each supplier on a cycle set by how much rides on it.",
  cardTitle: "Supplier AI review",
  cardKicker: "The AIC platform",
});


/** The supplier lifecycle, in the order the platform works through it. Describe only what the platform does today. */
const STEPS = [
  { title: "Discover", text: "Suppliers AIC can already see from your connected systems, such as the AI providers your models call, are suggested for the register so nothing you use is left off." },
  { title: "Register", text: "Record what each supplier does for you, the data it holds, whether that data leaves South Africa, whether a data processing agreement is signed, who owns the relationship and how critical the supplier is." },
  { title: "Ask the supplier", text: "Send five questions about its AI to the person at the supplier who knows. They answer through a secure link with no account. Nothing changes on your record until you read the answers and choose to apply them." },
  { title: "Read their documents", text: "Upload a SOC 2 report, ISO 27001 certificate, penetration test summary or data processing agreement. AIC reads it and lists what it found for a person on your side to check." },
  { title: "Flag the gaps", text: "Answers and records that leave you exposed are raised in plain words: personal information without a written agreement, data leaving South Africa unprotected, or AI you cannot override or explain." },
  { title: "Review on a cycle", text: "Each review is recorded as approved, approved with conditions or not approved, and the next one is scheduled from how much rides on the supplier." },
];

const QUESTIONS = [
  "Do you train your models on our data?",
  "Can we override an individual decision your AI makes?",
  "Can you explain an individual decision to the person it affected?",
  "Have you tested for unfair outcomes in the last year?",
  "Will you tell us before the model changes?",
];

const FLAGS = [
  { rule: "Personal information held with no written data processing agreement", law: "POPIA section 21" },
  { rule: "Personal information leaving South Africa without an agreement that protects it", law: "POPIA section 72" },
  { rule: "Special personal information held by a supplier rated low criticality", law: "POPIA sections 26 to 33" },
  { rule: "A supplier's AI decides about people, but you cannot override or explain the decision", law: "POPIA section 71" },
];

const CADENCE = [
  { level: "High", months: 12, example: "Hosts a scoring model or holds special personal information" },
  { level: "Medium", months: 24, example: "Processes personal information as part of a service" },
  { level: "Low", months: 36, example: "Holds little or no personal information" },
];

const FAQS = [
  {
    q: "Which suppliers should be on the register?",
    a: "Start with the AI providers your models call, your cloud host and your payroll provider: anyone who holds personal information for you or runs part of a decision about a person. POPIA section 21 expects a written agreement with each of them.",
  },
  {
    q: "Does the supplier need an AIC account?",
    a: "No. They answer through a link that lasts 30 days. The link is stored only as a fingerprint, and their answers are kept exactly as given until someone in your organisation applies them.",
  },
  {
    q: "Does AIC decide whether a supplier is safe?",
    a: "No. AIC reads documents and raises concerns, and a person in your organisation decides. The outcome and its date are recorded against the supplier.",
  },
  {
    q: "Can I share supplier reviews with an assessor or insurer?",
    a: "Yes. Suppliers and their flags are part of the evidence pack, alongside your AI register, risks, checks and decision records.",
  },
  {
    q: "Does using it make AIC certification more likely?",
    a: "No. The platform is a tool. Using it neither raises nor lowers the chance of certification, which is decided only against the published AIC standard.",
  },
];

/** The promise, the lifecycle step by step, what gets flagged and why, then questions. */
export default function SupplierAiReviewPage() {
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "AIC platform: Supplier AI review",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: c.description,
      url: `${SITE_URL}/platform/supplier-ai-review`,
      featureList: STEPS.map((s) => s.title),
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    breadcrumbLd([{ name: "Home", path: "/" }, { name: "The platform", path: "/platform" }, { name: "Supplier AI review", path: "/platform/supplier-ai-review" }]),
  ];

  return (
    <div className="aic-page inner">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <ProductOpening
        name={c.name}
        title="Third-party AI risk, answered in writing"
        lede="Most AI that decides about your customers and staff is bought in: the CV screener, the credit score, the fraud model inside the payment processor. You still answer for those decisions. Find your suppliers, ask them how their AI behaves, read their documents and review each one on a cycle."
        scene={SCENES["supplier-ai-review"].hero}
      />

      <div className="paper">
        <AnswersTo laws={c.answersTo} />

        <section className="block" aria-labelledby="steps-title">
          <div className="intro">
            <h2 id="steps-title">From discovery to review, in one place</h2>
            <p>Six steps replace the spreadsheet, the email chain and the folder of PDFs nobody reopens.</p>
          </div>
          <ol className="steps six">
            {STEPS.map((s, i) => (
              <li key={s.title} className="card">
                <Tag>Step {i + 1}</Tag>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="block" aria-labelledby="detail-title">
          <div className="intro">
            <h2 id="detail-title">What is asked, flagged and reviewed</h2>
          </div>
          <div className="terms">
            <Row level={3} title="Five questions about their AI">
              <p>Sent to the supplier with a link. Each answer is kept exactly as given, with who gave it and when.</p>
              <ol>
                {QUESTIONS.map((q) => <li key={q}>{q}</li>)}
              </ol>
            </Row>
            <Row level={3} title="What gets flagged">
              <p>Raised in plain words, with the law it touches, for a person to resolve.</p>
              <dl>
                {FLAGS.map((f) => (
                  <div key={f.rule}>
                    <dt>{f.rule}</dt>
                    <dd>{f.law}</dd>
                  </div>
                ))}
              </dl>
            </Row>
            <Row level={3} title="Reviewed as often as the risk demands">
              <p>
                The next review date follows from how critical the supplier is. A supplier past its
                date shows as review due.
              </p>
              <dl>
                {CADENCE.map((r) => (
                  <div key={r.level}>
                    <dt>{r.level}: every {r.months} months</dt>
                    <dd>{r.example}</dd>
                  </div>
                ))}
              </dl>
            </Row>
          </div>
        </section>

        <Questions items={FAQS} />
        <WorksWith slugs={["risk-management", "evidence-packs", "integrations"]} />
        <PlatformClosing
          title="See your own AI estate on the record"
          text="A short session on your own systems, with the person who will answer for them."
        />
      </div>
    </div>
  );
}
