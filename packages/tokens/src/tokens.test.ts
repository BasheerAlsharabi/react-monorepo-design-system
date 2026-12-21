import { describe, expect, it } from "vitest";
import {
  flattenTokens,
  formatCssCustomProperties,
  primitiveColors,
  semanticColors,
  toCssCustomProperties,
  toCssVariablesMap,
} from "./index.js";

describe("@rds/tokens", () => {
  it("maps semantic color tokens to existing primitive color values", () => {
    const primitiveValues = new Set(Object.values(flattenTokens(primitiveColors, "palette")));
    const semanticEntries = Object.entries(flattenTokens(semanticColors, "color"));

    expect(semanticEntries.length).toBeGreaterThan(0);

    for (const [key, value] of semanticEntries) {
      expect(primitiveValues.has(value), `${key} (${value}) must reference a primitive color`).toBe(
        true,
      );
    }
  });

  it("converts camelCase token keys into kebab-case CSS custom properties", () => {
    const vars = toCssVariablesMap({
      color: {
        action: {
          primaryHover: primitiveColors.blue[700],
          focusRing: primitiveColors.blue[500],
        },
      },
      borderWidth: {
        thin: "1px",
      },
    });

    expect(vars).toEqual({
      "--rds-color-action-primary-hover": primitiveColors.blue[700],
      "--rds-color-action-focus-ring": primitiveColors.blue[500],
      "--rds-border-width-thin": "1px",
    });
  });

  it("formats valid CSS blocks for custom selectors", () => {
    const css = formatCssCustomProperties({ "--rds-space-2": "0.5rem" }, '[data-theme="dark"]');

    expect(css).toBe('[data-theme="dark"] {\n  --rds-space-2: 0.5rem;\n}\n');
  });

  it("generates complete CSS custom properties output from the token registry", () => {
    const css = toCssCustomProperties();

    expect(css).toContain(":root {");
    expect(css).toContain("--rds-color-surface-canvas: #f8fafc;");
    expect(css).toContain("--rds-color-text-primary: #0f172a;");
    expect(css).toContain("--rds-space-4: 1rem;");
    expect(css).toContain("--rds-radius-lg: 0.5rem;");
    expect(css).toContain("--rds-motion-duration-fast: 120ms;");
  });
});
