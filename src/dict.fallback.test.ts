import { describe, expect, it } from "vitest";
import { phrase, usedFallback } from "./dict";

describe("usedFallback", () => {
  it("is true for a blank French string", () => {
    const table = { en: "Oak", fr: "  " };
    expect(phrase(table, "fr")).toEqual({ text: "Oak", locale: "en" });
    expect(usedFallback(table, "fr")).toBe(true);
    expect(usedFallback({ en: "Oak", fr: "Chêne" }, "fr")).toBe(false);
  });
});
