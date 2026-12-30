import { jsPDF } from "jspdf";
import type { CountryRegulation, RegStatus } from "@/app/data/regulatory-data";
import { shortDate } from "@/lib/dates";

/**
 * The draft compliance-measures document for one jurisdiction.
 *
 * Built from the same entry the map and the country page read. These used to be
 * 28 files made by hand on 1 Sep 2026; the entries moved on, the files did not,
 * and nine of them ended up naming a different legal status from the page that
 * linked to them. There is no second copy to forget now.
 */

const STATUS_DEFINITIONS: Record<RegStatus, string> = {
  "In force": "currently binding law.",
  "Enacted, phasing in": "passed, with obligations taking effect on a timetable.",
  "Proposed / draft legislation": "under legislative process, not yet binding.",
  "Voluntary framework": "an official reference framework without legal force.",
  "Guidance only": "non-binding guidance from a government body.",
  "No dedicated AI law identified":
    "no AI-specific statute found; general law (e.g. data protection) may still apply.",
};

const LEFT = 25;
const WIDTH = 160;
const PAGE_BOTTOM = 282;

type Colour = [number, number, number];
const INK: Colour = [10, 22, 40];
const GOLD: Colour = [201, 146, 10];
const MUTED: Colour = [94, 107, 123];

/**
 * The built-in PDF fonts cover Western European letters only. Anything outside
 * that (the Polish n with an accent, curly quotes) would print as the wrong
 * character, so it falls back to its plain form.
 */
export function printable(text: string): string {
  return text
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/[^\x00-\xff]/g, (c) => c.normalize("NFD").replace(/[^\x00-\xff]/g, ""));
}

export function compliancePdf(j: CountryRegulation): ArrayBuffer {
  const doc = new jsPDF({ orientation: "p", unit: "mm", format: "a4" });
  doc.setProperties({
    title: printable(`Expected compliance measures: ${j.name}`),
    author: "AI Integrity Certification",
  });
  let y = 25;

  const write = (
    text: string,
    { size = 10, bold = false, colour = INK, x = LEFT, width = WIDTH } = {}
  ) => {
    // Set before measuring: line breaks depend on the font.
    const style = () => {
      doc.setFont("helvetica", bold ? "bold" : "normal");
      doc.setFontSize(size);
      doc.setTextColor(...colour);
    };
    style();
    const step = size * 0.5;
    for (const line of doc.splitTextToSize(printable(text), width) as string[]) {
      if (y + step > PAGE_BOTTOM) {
        doc.addPage();
        y = 25;
        style();
      }
      doc.text(line, x, y);
      y += step;
    }
  };
  const heading = (text: string) => {
    y += 6;
    if (y + 16 > PAGE_BOTTOM) {
      doc.addPage();
      y = 25;
    }
    write(text, { size: 12, bold: true });
    y += 1.5;
  };

  write("AI Integrity Certification", { bold: true, colour: GOLD });
  y += 5;
  write(`Expected compliance measures: ${j.name}`, { size: 17, bold: true });
  y += 3;

  const notice = printable(
    `DRAFT, generated from public framework information, not yet reviewed by counsel. This document is a general orientation guide and does not constitute legal advice. Entry last checked ${shortDate(j.verifiedAt)}.`
  );
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  const noticeLines = doc.splitTextToSize(notice, WIDTH - 10) as string[];
  const noticeHeight = noticeLines.length * 4.25 + 6;
  doc.setDrawColor(...GOLD);
  doc.setFillColor(253, 246, 227);
  doc.rect(LEFT, y, WIDTH, noticeHeight, "FD");
  doc.setTextColor(122, 86, 8);
  doc.text(noticeLines, LEFT + 5, y + 6, { lineHeightFactor: 1.42 });
  y += noticeHeight + 8;

  for (const [label, value] of [
    ["Framework", j.framework],
    ["Authority", j.authority],
    ["Status", j.status],
  ]) {
    const top = y;
    write(label, { size: 9.5, bold: true });
    y = top;
    write(value, { size: 9.5, x: LEFT + 35, width: WIDTH - 35 });
    y += 2.5;
  }

  heading("Regulatory summary");
  write(j.summary);

  heading("How AIC's methodology maps to this framework");
  write(
    "AIC certifies against the Five Algorithmic Rights: a named accountable human, the right to know when an automated decision is made, the right to a human review, the right to an override, and the right to appeal. Where this jurisdiction's framework specifies its own requirements (risk tiers, disclosure duties, audit obligations), an AIC assessment is structured to produce evidence that speaks directly to those requirements. AIC certification is not itself a determination of legal compliance with local law, and does not substitute for qualified legal advice in this jurisdiction."
  );

  if (j.detail) {
    heading("Sources");
    for (const s of j.detail.sources) write(`${s.label}: ${s.url}`, { size: 9 });
  }

  heading("Status definitions");
  for (const [status, meaning] of Object.entries(STATUS_DEFINITIONS)) {
    write(`${status}: ${meaning}`, { size: 8.5, colour: MUTED });
  }

  y += 6;
  write(
    "AI Integrity Certification (Pty) Ltd, South Africa. This document is provided for general orientation only, is not legal advice, and should be verified against primary legislative sources or qualified counsel before being relied upon. Contact us at aiccertified.cloud/contact to report an inaccuracy or request prioritisation of a jurisdiction.",
    { size: 8, colour: MUTED }
  );

  return doc.output("arraybuffer");
}
