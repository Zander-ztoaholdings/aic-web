"use client";

import { useState } from "react";
import Link from "next/link";
import type { ObligationCoverage } from "@/app/data/regulatory-data";

/**
 * One duty the law sets, with where it meets the AIC standard beside it. On a
 * phone the duty shows with the requirement codes, and AIC's reading of the
 * pairing opens on a tap.
 */
export default function Duty({ text, coverage }: { text: string; coverage: ObligationCoverage | null }) {
  const [open, setOpen] = useState(false);

  return (
    <li className={open ? "open" : undefined}>
      <p>{text}</p>
      {coverage ? (
        <div className="meets">
          <div className="codes">
            <span>Meets</span>
            {coverage.codes.map((code) => (
              <Link key={code} href={`/standard#req-${code}`} aria-label={`AIC requirement ${code}`}>{code}</Link>
            ))}
            <button type="button" className="fold" aria-label="How this duty meets the AIC standard" aria-expanded={open} onClick={() => setOpen(!open)} />
          </div>
          <p>{coverage.note}</p>
        </div>
      ) : (
        <div className="meets none">Nothing in the AIC standard maps to this.</div>
      )}
    </li>
  );
}
