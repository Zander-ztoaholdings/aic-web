import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { allJurisdictions } from "@/app/data/regulatory-data";
import { compliancePdf, printable } from "@/lib/compliance-pdf";
import { shortDate } from "@/lib/dates";

/** The text a PDF draws, without the line breaks added to fit the page. */
function textOf(pdf: ArrayBuffer): string {
  const raw = Buffer.from(pdf).toString("latin1");
  return [...raw.matchAll(/\(((?:\\.|[^\\)])*)\) Tj/g)]
    .map((m) => m[1].replace(/\\(.)/g, "$1"))
    .join(" ")
    .replace(/\s+/g, " ");
}
const flat = (s: string) => printable(s).replace(/\s+/g, " ");

describe("draft compliance measures", () => {
  it("states what the map states, for every jurisdiction", () => {
    for (const j of allJurisdictions()) {
      const text = textOf(compliancePdf(j));
      for (const part of [j.name, j.framework, j.authority, j.summary]) {
        expect(text, j.slug).toContain(flat(part));
      }
      expect(text, j.slug).toContain(`Status ${j.status} `);
      expect(text, j.slug).toContain(`Entry last checked ${shortDate(j.verifiedAt)}`);
    }
  });

  it("has no hand-made copies left to fall behind", () => {
    expect(existsSync("public/compliance-measures")).toBe(false);
  });

  it("keeps letters the font has and simplifies those it lacks", () => {
    expect(printable("México, Poznań")).toBe("México, Poznan");
  });
});
