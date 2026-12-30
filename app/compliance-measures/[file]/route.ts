import { allJurisdictions } from "@/app/data/regulatory-data";
import { compliancePdf } from "@/lib/compliance-pdf";

// Built once per release, from the same data as the map.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return allJurisdictions().map((j) => ({ file: `${j.pdfSlug}.pdf` }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const j = allJurisdictions().find((c) => `${c.pdfSlug}.pdf` === file);
  if (!j) return new Response("Not found", { status: 404 });
  return new Response(compliancePdf(j), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="aic-draft-compliance-measures-${file}"`,
    },
  });
}
