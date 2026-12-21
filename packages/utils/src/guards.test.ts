import { describe, expect, it } from "vitest";
import { assertNever, isDefined } from "./guards.js";

describe("isDefined", () => {
  it("returns false for null and undefined", () => {
    expect(isDefined(null)).toBe(false);
    expect(isDefined(undefined)).toBe(false);
  });

  it("returns true for defined falsy values", () => {
    expect(isDefined(0)).toBe(true);
    expect(isDefined("")).toBe(true);
    expect(isDefined(false)).toBe(true);
  });

  it("narrows array elements cleanly", () => {
    const result = ["a", null, "b", undefined].filter(isDefined);
    expect(result).toEqual(["a", "b"]);
  });
});

describe("assertNever", () => {
  it("throws with the default message when invoked at runtime", () => {
    expect(() => assertNever("unexpected" as never)).toThrow("Unexpected value: unexpected");
  });

  it("throws with a custom message when provided", () => {
    expect(() => assertNever("x" as never, "Unhandled variant")).toThrow("Unhandled variant");
  });
});
