import type { ReactNode } from "react";
import Tag from "@/app/components/Tag";
import "@/app/components/page.css";
import "./register.css";

/**
 * The answer to "is this real?", for a certificate or an AIC Aware badge: the
 * answer in words on the left, and what the record says on the right. Rows with
 * nothing recorded are left out. With no record there is no right half.
 */
export default function Record({
  tag,
  tone,
  title,
  children,
  id,
  rows = [],
  note,
}: {
  tag: string;
  tone: "good" | "bad" | "unknown";
  title: string;
  children: ReactNode;
  id: string;
  rows?: [name: string, value: string][];
  note?: string;
}) {
  const shown = rows.filter(([, value]) => value);
  return (
    <section className={`opening record ${tone}${shown.length ? "" : " alone"}`}>
      <div className="say">
        <Tag>{tag}</Tag>
        <div>
          <p className="id">{id}</p>
          <h1>{title}</h1>
          {children}
        </div>
      </div>
      {shown.length > 0 && (
        <div className="sheet">
          <dl>
            {shown.map(([name, value]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          {note && <p>{note}</p>}
        </div>
      )}
    </section>
  );
}
