import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { ReactNode } from "react";
import ReadingPage from "@/app/components/ReadingPage";
import { SITE_URL, SITE_NAME, breadcrumbLd } from "@/lib/seo";
import { KIND_LABEL, authorHref, formatDate, headingId, markdownHeadings, readingMinutes, type NewsItem, type NewsKind } from "@/lib/news";

/** Articles and policy updates, on the shared reading page. */

function textOf(children: ReactNode): string {
  if (typeof children === "string" || typeof children === "number") return String(children);
  if (Array.isArray(children)) return children.map(textOf).join("");
  if (children && typeof children === "object" && "props" in children) {
    return textOf((children as { props: { children?: ReactNode } }).props.children);
  }
  return "";
}

export default function EditorialArticle({
  kind,
  slug,
  title,
  summary,
  date,
  topic,
  author,
  content,
  related,
  jurisdictions = [],
}: {
  kind: NewsKind;
  slug: string;
  title: string;
  summary: string;
  date: string;
  topic: string;
  author: string;
  content: string;
  related: NewsItem[];
  jurisdictions?: string[];
}) {
  const path = `/${kind === "article" ? "articles" : "policy"}/${slug}`;
  const url = `${SITE_URL}${path}`;
  const minutes = readingMinutes(content);
  const toc = markdownHeadings(content);
  const byline = author || "AIC editorial team";
  const bylineHref = author ? authorHref(author) : "/about";

  const ld = [
    {
      "@context": "https://schema.org",
      "@type": kind === "policy" ? "NewsArticle" : "BlogPosting",
      headline: title.slice(0, 110),
      description: summary,
      image: {
        "@type": "ImageObject",
        url: `${SITE_URL}/og?title=${encodeURIComponent(title)}&kicker=${encodeURIComponent(KIND_LABEL[kind])}`,
        width: 1200,
        height: 630,
      },
      keywords: [topic, ...jurisdictions, "AI governance", "AI accountability"].filter(Boolean).join(", "),
      about: [{ "@type": "Thing", name: topic }, ...jurisdictions.map((j) => ({ "@type": "Place", name: j }))],
      datePublished: date || undefined,
      dateModified: date || undefined,
      inLanguage: "en-ZA",
      articleSection: topic,
      wordCount: (content || "").split(/\s+/).filter(Boolean).length,
      timeRequired: `PT${minutes}M`,
      author: author
        ? { "@type": "Person", name: author, url: bylineHref ? `${SITE_URL}${bylineHref}` : undefined }
        : { "@type": "Organization", name: SITE_NAME, "@id": `${SITE_URL}/#organization` },
      publisher: { "@id": `${SITE_URL}/#organization` },
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      isPartOf: { "@type": "Blog", name: "AIC news", url: `${SITE_URL}/news` },
      ...(jurisdictions.length ? { spatialCoverage: jurisdictions.map((j) => ({ "@type": "Place", name: j })) } : {}),
    },
    breadcrumbLd([
      { name: "Home", path: "/" },
      { name: "News", path: "/news" },
      { name: KIND_LABEL[kind], path: kind === "article" ? "/articles" : "/policy" },
      { name: title, path },
    ]),
  ];

  return (
    <ReadingPage
      ld={ld}
      within={{ href: kind === "article" ? "/articles" : "/policy", label: KIND_LABEL[kind], topic }}
      title={title}
      summary={summary}
      byline={
        <>
          {bylineHref ? <Link href={bylineHref}>{byline}</Link> : byline}
          {date && <>, <time dateTime={date}>{formatDate(date)}</time></>}
          {`, ${minutes} minute read`}
        </>
      }
      toc={toc}
      related={{
        title: "Related reading",
        all: { href: "/news", label: "All news" },
        items: related.map((r) => ({ href: r.href, title: r.title, note: [KIND_LABEL[r.kind], formatDate(r.date)].filter(Boolean).join(", ") })),
      }}
      aware={{
        title: "See where your organisation stands",
        text: "AIC Aware is a free self-assessment against the AIC standard. It takes about ten minutes and shows which decisions still lack a named, accountable person.",
        also: { href: "/guides", label: "Read the guides" },
      }}
    >
      <div className="aic-prose">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            h1: ({ children }) => <h2 id={headingId(textOf(children))}>{children}</h2>,
            h2: ({ children }) => <h2 id={headingId(textOf(children))}>{children}</h2>,
            img: ({ src, alt }) => (
              <img src={typeof src === "string" ? src : ""} alt={alt || ""} loading="lazy" decoding="async" />
            ),
            a: ({ href, children }) => {
              const external = typeof href === "string" && /^https?:\/\//.test(href) && !href.startsWith(SITE_URL);
              return external
                ? <a href={href} target="_blank" rel="noopener">{children}</a>
                : <a href={href}>{children}</a>;
            },
          }}
        >
          {content}
        </ReactMarkdown>
      </div>
      {kind === "policy" && (
        <p className="note">
          Policy updates record a development and its primary source. They are not legal advice. For
          where the law stands today in each country, see the{" "}
          <Link href="/regulatory-map">regulatory map</Link>.
        </p>
      )}
    </ReadingPage>
  );
}
