"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

/** Look a certificate up by the ID printed on its badge. */
export default function VerifyForm() {
  const [certId, setCertId] = useState("");
  const router = useRouter();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = certId.trim();
    if (id) router.push(`/verify/${encodeURIComponent(id)}`);
  };

  return (
    <form onSubmit={submit} className="lookup">
      <label>
        Certificate ID
        <input
          type="text"
          required
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          placeholder="AIC-XXXXXXXX-2026"
          value={certId}
          onChange={(e) => setCertId(e.target.value)}
        />
      </label>
      <button type="submit" className="button gold">Verify</button>
    </form>
  );
}
