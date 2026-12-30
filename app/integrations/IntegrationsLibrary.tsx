"use client";

import { useMemo, useState } from "react";
import Tag from "@/app/components/Tag";
import { CATEGORIES, INTEGRATIONS, type Integration, type IntegrationCategory, type IntegrationStatus } from "@/app/data/integrations";
import IntegrationLogo from "./IntegrationLogo";

type StatusFilter = "all" | IntegrationStatus;

const STATUS_LABEL: Record<IntegrationStatus, string> = {
  live: "Live",
  built: "Built, awaiting first client",
};

/**
 * A browsable library of the systems AIC reads: search, a category filter and
 * a status filter. On a phone, what each one reads opens on a tap.
 */
export default function IntegrationsLibrary() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<IntegrationCategory | "All">("All");
  const [status, setStatus] = useState<StatusFilter>("all");

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: INTEGRATIONS.length };
    for (const i of INTEGRATIONS) c[i.category] = (c[i.category] ?? 0) + 1;
    return c;
  }, []);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INTEGRATIONS.filter(
      (i) =>
        (category === "All" || i.category === category) &&
        (status === "all" || i.status === status) &&
        (!q || i.name.toLowerCase().includes(q) || i.reads.toLowerCase().includes(q) || i.category.toLowerCase().includes(q)),
    ).sort((a, b) => (a.status === b.status ? a.name.localeCompare(b.name) : a.status === "live" ? -1 : 1));
  }, [query, category, status]);

  const look = (active: boolean) => `button${active ? " solid" : ""}`;

  return (
    <div>
      <div className="filters">
        <input
          type="search"
          aria-label="Search integrations"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name or what it reads"
        />
        <div className="buttons" role="group" aria-label="Filter by status">
          {(["all", "live", "built"] as StatusFilter[]).map((s) => (
            <button key={s} type="button" aria-pressed={status === s} onClick={() => setStatus(s)} className={look(status === s)}>
              {s === "all" ? "All statuses" : STATUS_LABEL[s]}
            </button>
          ))}
        </div>
        <div className="buttons" role="group" aria-label="Filter by category">
          {(["All", ...CATEGORIES] as const).map((c) => (
            <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)} className={look(category === c)}>
              {c} <span>{counts[c] ?? 0}</span>
            </button>
          ))}
        </div>
      </div>

      <p className="note" aria-live="polite">
        Showing {shown.length} of {INTEGRATIONS.length}
      </p>

      {shown.length === 0 ? (
        <div className="card state">
          <h3>Nothing matches that search.</h3>
          <p>Try another name, or tell us which system you need below.</p>
        </div>
      ) : (
        <ul className="thirds">
          {shown.map((i) => <System key={i.name} {...i} />)}
        </ul>
      )}
    </div>
  );
}

function System({ name, category, status, reads }: Integration) {
  const [open, setOpen] = useState(false);
  return (
    <li className={`card system ${status}${open ? " open" : ""}`}>
      <div className="who">
        <IntegrationLogo name={name} />
        <div>
          <h3>{name}</h3>
          <p>{category}</p>
        </div>
        <button type="button" className="fold" aria-label={`What AIC reads from ${name}`} aria-expanded={open} onClick={() => setOpen(!open)} />
      </div>
      <p className="reads">{reads}</p>
      <Tag>{STATUS_LABEL[status]}</Tag>
    </li>
  );
}
