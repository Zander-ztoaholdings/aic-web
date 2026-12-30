/** A date as the site writes it: 4 Sep 2026. (en-GB alone gives "4 Sept 2026".) */
export function shortDate(value: string | Date): string {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  return d
    .toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })
    .replace("Sept", "Sep");
}
