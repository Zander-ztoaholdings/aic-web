import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Tag from "@/app/components/Tag";
import "@/app/components/page.css";
import "@/app/components/reading.css";
import PeekModal from "@/app/components/PeekModal";
import { formatDate, readingMinutes } from "@/lib/news-shared";

/** The centre peek for an article or policy update opened from a list. The
 *  full page (with its structured data) is one click away and is what a
 *  refresh, a shared link or a crawler gets. */
export default function PeekArticle({ href, kicker, title, summary, date, author, content }: {
  href: string; kicker: string; title: string; summary: string; date: string; author: string; content: string;
}) {
  return (
    <PeekModal label={title}>
      <div className="aic-page peek">
        <header>
          <Tag>{kicker}</Tag>
          <h2>{title}</h2>
          <p>
            {author || "AIC editorial team"}
            {date && <>, <time dateTime={date}>{formatDate(date)}</time></>}
            {`, ${readingMinutes(content)} minute read`}
          </p>
        </header>
        <div className="inside">
          {summary && <p className="summary">{summary}</p>}
          <div className="aic-prose">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
          </div>
          <div className="buttons">
            <Link href={href} className="button solid">Open as a full page</Link>
            <Link href="/news" className="button">All news</Link>
          </div>
        </div>
      </div>
    </PeekModal>
  );
}
