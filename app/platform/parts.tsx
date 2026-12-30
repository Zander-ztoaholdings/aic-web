import type { ReactNode } from "react";
import Link from "next/link";
import Row from "@/app/components/Row";
import Tag from "@/app/components/Tag";
import MockScene from "@/app/components/product/MockScene";
import { CAPABILITY_BY_SLUG } from "@/app/data/capabilities";
import type { Mock } from "@/app/data/capability-mocks";
import { PLATFORM_URL } from "@/app/data/platform-data";
import "@/app/components/page.css";
import "./platform.css";

// What the platform's pages share.

export function Buttons() {
  return (
    <div className="buttons">
      <Link href="/contact?topic=platform" className="button gold">Book a walk-through</Link>
      <a href={`${PLATFORM_URL}/signup`} className="button">Register your organisation</a>
    </div>
  );
}

/** The opening of a page with a screen of the platform beside the words. */
export function ProductOpening({
  name,
  title,
  lede,
  scene,
  within = { href: "/platform", label: "The platform" },
  buttons = <Buttons />,
}: {
  name: string;
  title: string;
  lede: string;
  scene: Mock;
  /** The page this one sits under. */
  within?: { href: string; label: string };
  buttons?: ReactNode;
}) {
  return (
    <section className="opening product">
      <div className="say">
        <Tag>
          <span><Link href={within.href}>{within.label}</Link> / {name}</span>
        </Tag>
        <div>
          <h1>{title}</h1>
          <p>{lede}</p>
          {buttons}
        </div>
      </div>
      <div className="show">
        <MockScene mock={scene} eager />
      </div>
    </section>
  );
}

export function AnswersTo({ laws }: { laws: string[] }) {
  return (
    <section className="block offer first plain" aria-labelledby="laws-title">
      <h2 id="laws-title">What it answers to</h2>
      <div>
        <ul className="laws">
          {laws.map((a) => {
            const [name, ...rest] = a.split(":");
            return (
              <li key={a}>
                <strong>{name}</strong>
                {rest.length > 0 && <span>{rest.join(":").trim()}</span>}
              </li>
            );
          })}
        </ul>
        <p className="small">
          The platform is a tool. Using it neither raises nor lowers the chance of AIC certification,
          which is decided only against the <Link href="/standard">published standard</Link>. See{" "}
          <Link href="/impartiality">impartiality</Link>.
        </p>
      </div>
    </section>
  );
}

export function Questions({ items }: { items: { q: string; a: string }[] }) {
  return (
    <section className="block" aria-labelledby="questions-title">
      <div className="intro">
        <h2 id="questions-title">Questions</h2>
      </div>
      <div className="terms">
        {items.map((f) => (
          <Row key={f.q} level={3} title={f.q}>
            <p>{f.a}</p>
          </Row>
        ))}
      </div>
    </section>
  );
}

export function WorksWith({ slugs }: { slugs: string[] }) {
  return (
    <section className="block" aria-labelledby="with-title">
      <div className="intro">
        <h2 id="with-title">Works with</h2>
        <p>
          <Link href="/platform">See everything the platform does</Link>
        </p>
      </div>
      <div className="thirds">
        {slugs.map((s) => {
          const c = CAPABILITY_BY_SLUG[s];
          return (
            <Link key={s} href={c ? `/platform/${s}` : "/integrations"} className="card">
              <span className="words">
                <strong>{c?.name ?? "Integrations"}</strong>
                <span>{c?.lede ?? "The systems AIC reads every night, read-only."}</span>
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export function PlatformClosing({ title, text }: { title: string; text: string }) {
  return (
    <section className="block closing" aria-labelledby="closing-title">
      <h2 id="closing-title">{title}</h2>
      <div>
        <p>{text}</p>
        <Buttons />
      </div>
    </section>
  );
}
