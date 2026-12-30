"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import type { Mock } from "@/app/data/capability-mocks";
import MockScene from "./MockScene";

/**
 * The platform page's opening: a row of tabs above a product screen, which
 * steps through the products on its own every few seconds and stops when a
 * visitor picks one.
 */
export default function PlatformTour({ tabs }: { tabs: { name: string; mock: Mock }[] }) {
  const [i, setI] = useState(0);
  const [held, setHeld] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (held || reduce) return;
    const t = setInterval(() => setI((n) => (n + 1) % tabs.length), 5200);
    return () => clearInterval(t);
  }, [held, reduce, tabs.length]);

  return (
    <div className="tour">
      <div role="tablist" aria-label="Products">
        {tabs.map((t, n) => (
          <button
            key={t.name}
            type="button"
            role="tab"
            id={`tour-${n}`}
            aria-selected={n === i}
            aria-controls="tour-screen"
            onClick={() => { setI(n); setHeld(true); }}
            className="button"
          >
            {t.name}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="tour-screen" aria-labelledby={`tour-${i}`} className="stage">
        <MockScene key={i} mock={tabs[i].mock} eager />
      </div>
    </div>
  );
}
