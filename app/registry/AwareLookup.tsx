"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const CODE_RE = /^AWR-[0-9A-HJKMNP-TV-Z]{4}-[0-9A-HJKMNP-TV-Z]{4}$/;

// Badge-code lookup for the AIC Aware section of the registry.
export default function AwareLookup() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [bad, setBad] = useState(false);

  function go(e: React.FormEvent) {
    e.preventDefault();
    const c = code.trim().toUpperCase().replace(/[IL]/g, "1").replace(/O/g, "0");
    if (!CODE_RE.test(c)) return setBad(true);
    router.push(`/registry/aware/${c}`);
  }

  return (
    <section className="block closing" aria-labelledby="badge-title">
      <h2 id="badge-title">Check an AIC Aware badge</h2>
      <div>
        <p>
          AIC Aware is a self-declaration made by a registered organisation and its named
          accountable person, not certification. Every badge carries a code and links to its entry
          here, so you can see whether it is current.
        </p>
        <form onSubmit={go} className="lookup">
          <label>
            Badge code
            <input
              required
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              value={code}
              onChange={(e) => { setCode(e.target.value); setBad(false); }}
              placeholder="AWR-XXXX-XXXX"
            />
          </label>
          {bad && <p role="alert" className="wrong">Badge codes look like AWR-7K2M-9XQ4.</p>}
          <button type="submit" className="button gold">Check</button>
        </form>
        <div className="buttons">
          <Link href="/registry/aware" className="button">Browse listed AIC Aware organisations</Link>
        </div>
      </div>
    </section>
  );
}
