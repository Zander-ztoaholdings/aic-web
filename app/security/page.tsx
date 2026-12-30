import Row from "@/app/components/Row";
import Tag from "@/app/components/Tag";
import "@/app/components/page.css";
import { SECTIONS } from "@/app/data/security";
import { CONTACT_EMAIL } from "@/lib/contact";

/**
 * Security at AIC: what is actually in place, stated plainly enough that a
 * client's security lead or an insurer can check it. Every statement here
 * must stay true; if a control changes, this page changes with it.
 */
export default function SecurityPage() {
  return (
    <div className="aic-page inner">
      <section className="opening short">
        <div className="say">
          <Tag>Security</Tag>
          <div>
            <h1>Security</h1>
            <div>
              <p>
                How AIC protects the records organisations trust it with. Each statement below describes
                something in place today.
              </p>
              <p>Last updated: December 2026</p>
            </div>
          </div>
        </div>
      </section>

      <div className="paper">
        <section className="block terms" aria-label="What is in place">
          {SECTIONS.map((s, i) => (
            <Row key={s.title} title={`${i + 1}. ${s.title}`}>
              <ul>
                {s.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </Row>
          ))}
          <Row title={`${SECTIONS.length + 1}. Reporting a vulnerability`}>
            <p>
            If you believe you have found a security issue, email{" "}
            <a href={`mailto:${CONTACT_EMAIL}?subject=Security%20report`}>{CONTACT_EMAIL}</a>{" "}
            with &ldquo;Security report&rdquo; in the subject, what you found and how to reproduce it. We acknowledge reports within two working days and will not take action against
            anyone who reports in good faith, avoids other people&apos;s data, and gives us reasonable time to fix the issue.
            </p>
          </Row>
        </section>
      </div>
    </div>
  );
}
