import { describe, expect, it } from "vitest";
import { shortDate } from "@/lib/dates";

describe("shortDate", () => {
  it("writes dates in the house style", () => {
    expect(shortDate("2026-09-04")).toBe("4 Sep 2026");
    expect(shortDate("2026-10-30T23:30:00Z")).toBe("30 Oct 2026");
  });

  it("is empty for a date that is missing or wrong", () => {
    expect(shortDate("")).toBe("");
    expect(shortDate("soon")).toBe("");
  });
});
