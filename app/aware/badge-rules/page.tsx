import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/seo";
import Tag from "@/app/components/Tag";
import "@/app/components/page.css";

export const metadata: Metadata = pageMetadata({
  path: "/aware/badge-rules",
  title: "AIC Aware badge rules",
  description: "Where and how an AIC Aware badge may be used, what it does and does not mean, and when AIC withdraws one.",
  cardKicker: "AIC Aware",
});

// DRAFT for Zander's review. These are the rules the submission declaration
// refers to; changing their meaning after badges are issued needs notice to
// badge holders.

function Rule({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2>{title}</h2>
      <div>{children}</div>
    </section>
  );
}

function List({ items }: { items: ReactNode[] }) {
  return (
    <ul>
      {items.map((x, i) => <li key={i}>{x}</li>)}
    </ul>
  );
}

export default function BadgeRulesPage() {
  return (
    <div className="aic-page inner">
      <section className="opening short">
        <div className="say">
          <Tag>AIC Aware, version 2026-10</Tag>
          <div>
            <h1>Badge rules</h1>
            <p>These rules form part of the declaration every organisation confirms when its badge is issued.</p>
          </div>
        </div>
      </section>

      <div className="paper">
        <div className="block terms">
          <Rule title="What the badge means">
            <p>
              An AIC Aware badge shows that a registered organisation has declared, through a named and accountable person, how it uses AI in
              decisions that affect people. It is a <strong>self-declaration</strong>. It is not AIC certification,
              it is not an independent audit, and it does not mean AIC has checked, approved or endorsed any AI system or product.
            </p>
          </Rule>
          <Rule title="Where you may use it">
            <p>While the badge is valid, the organisation it was issued to may show it on:</p>
            <List items={[
              "its own website",
              "its staff's email signatures",
              "proposals, tenders and supplier questionnaires",
              "presentations, annual reports and ESG or sustainability reports",
            ]} />
          </Rule>
          <Rule title="How to use it">
            <List items={[
              <>Online, always link the badge to its entry in the <Link href="/registry/aware">AIC Public Registry</Link>. The embed code from your AIC account does this for you.</>,
              "Offline, where a link is not possible, show the badge with its code visible so a reader can check it at aiccertified.cloud/registry.",
              "Use the badge as issued. Do not change its wording, colours or proportions, crop it, or combine it with other marks in a way that suggests it is a certification.",
              "Refer to it as “AIC Aware” or “AIC Aware (self-declared)”.",
            ]} />
          </Rule>
          <Rule title="Where you may not use it">
            <List items={[
              "on products, packaging or product documentation, or in any way that suggests a particular AI system or product has been certified or approved",
              "in any wording such as “AIC certified”, “AIC approved” or “endorsed by AIC”",
              "after it has expired or been revoked",
              "by any organisation other than the one it was issued to, including parent companies, subsidiaries and partners, which need their own",
            ]} />
          </Rule>
          <Rule title="Keeping it valid">
            <List items={[
              "A badge is valid for twelve months from issue. Renew it by completing AIC Aware again in your account before it expires.",
              "If your accountable person leaves or changes role, name the new person in your account within 30 days.",
              "If the way you use AI changes materially, for example a new system that makes decisions about people, complete AIC Aware again so the declaration stays true.",
            ]} />
          </Rule>
          <Rule title="Revocation">
            <p>AIC may revoke a badge if:</p>
            <List items={[
              "the declaration is found to be untrue or misleading",
              "the badge is used outside these rules and the use is not corrected within 14 days of AIC asking",
              "the organisation has no current accountable person",
              "the organisation asks for it to be withdrawn",
            ]} />
            <p>
              A revoked badge shows as revoked, with the reason, on its registry entry and on every site that embeds it. The organisation must
              remove it from anything it controls within 14 days. To dispute a revocation, write to us within 30 days; someone who was not
              involved in the decision will review it.
            </p>
          </Rule>
          <Rule title="Reporting misuse">
            <p>
              If you see an AIC Aware badge that does not link to a valid registry entry, or is used in a way these rules do not allow, please{" "}
              <Link href="/contact">tell us</Link>.
            </p>
          </Rule>
        </div>
      </div>
    </div>
  );
}
