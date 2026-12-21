import { describe, expect, it } from "vitest";
import { cn } from "./cn.js";

describe("cn", () => {
  it("joins string and number values while ignoring falsy entries", () => {
    expect(cn("btn", null, undefined, false, "", 0, "btn--primary", 2)).toBe("btn btn--primary 2");
  });

  it("handles nested arrays and trims whitespace", () => {
    expect(cn("  card ", ["card--padded", [null, "card--elevated"]])).toBe(
      "card card--padded card--elevated",
    );
  });

  it("includes only truthy keys from condition dictionaries", () => {
    expect(
      cn("input", {
        "input--error": true,
        "input--disabled": false,
        "input--focus": null,
        "   ": true,
      }),
    ).toBe("input input--error");
  });
});
