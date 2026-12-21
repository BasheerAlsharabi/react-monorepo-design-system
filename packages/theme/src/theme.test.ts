import { primitiveColors } from "@rds/tokens";
import { describe, expect, it, vi } from "vitest";
import {
  applyTheme,
  createTheme,
  darkTheme,
  isThemePreference,
  lightTheme,
  resolveTheme,
  THEME_ATTRIBUTE,
  themeToCss,
  themeToCssVariables,
  watchSystemTheme,
} from "./index.js";

describe("@rds/theme", () => {
  it("defines matching semantic variable keys for light and dark themes", () => {
    const lightKeys = Object.keys(themeToCssVariables(lightTheme)).sort();
    const darkKeys = Object.keys(themeToCssVariables(darkTheme)).sort();

    expect(darkKeys).toEqual(lightKeys);
    expect(lightKeys).toContain("--rds-color-surface-canvas");
    expect(lightKeys).toContain("--rds-color-text-primary");
  });

  it("creates custom themes by overriding only specified semantic tokens", () => {
    const brandTheme = createTheme({
      name: "ocean",
      extends: lightTheme,
      colors: {
        action: {
          primary: primitiveColors.blue[800],
        },
      },
    });

    expect(brandTheme.name).toBe("ocean");
    expect(brandTheme.mode).toBe("light");
    expect(brandTheme.colors.action.primary).toBe(primitiveColors.blue[800]);
    expect(brandTheme.colors.action.primaryHover).toBe(lightTheme.colors.action.primaryHover);
    expect(brandTheme.colors.surface.canvas).toBe(lightTheme.colors.surface.canvas);
  });

  it("generates CSS rules with color-scheme and higher-specificity root selectors", () => {
    const css = themeToCss(darkTheme);

    expect(css).toContain(':root[data-theme="dark"]');
    expect(css).toContain('[data-theme="dark"] {');
    expect(css).toContain("color-scheme: dark;");
    expect(css).toContain(`--rds-color-surface-canvas: ${primitiveColors.neutral[950]};`);
  });

  it("validates untrusted theme preference values at runtime", () => {
    expect(isThemePreference("light")).toBe(true);
    expect(isThemePreference("dark")).toBe(true);
    expect(isThemePreference("system")).toBe(true);
    expect(isThemePreference("purple")).toBe(false);
    expect(isThemePreference(null)).toBe(false);
    expect(isThemePreference(123)).toBe(false);
  });

  it("resolves system preference explicitly", () => {
    expect(resolveTheme("light", "dark")).toBe("light");
    expect(resolveTheme("dark", "light")).toBe("dark");
    expect(resolveTheme("system", "dark")).toBe("dark");
    expect(resolveTheme("system", "light")).toBe("light");
  });

  it("applies the theme attribute to the target element", () => {
    const setAttribute = vi.fn();
    applyTheme("dark", { setAttribute } as unknown as HTMLElement);

    expect(setAttribute).toHaveBeenCalledWith(THEME_ATTRIBUTE, "dark");
  });

  it("subscribes to prefers-color-scheme changes and cleans up the listener", () => {
    const addEventListener = vi.fn();
    const removeEventListener = vi.fn();
    const matchMedia = vi.fn().mockReturnValue({
      matches: false,
      addEventListener,
      removeEventListener,
    });

    vi.stubGlobal("window", { matchMedia });

    try {
      const onChange = vi.fn();
      const unsubscribe = watchSystemTheme(onChange);

      expect(addEventListener).toHaveBeenCalledWith("change", expect.any(Function));
      const listener = addEventListener.mock.calls[0]?.[1] as (event: MediaQueryListEvent) => void;
      listener({ matches: true } as MediaQueryListEvent);
      expect(onChange).toHaveBeenCalledWith("dark");

      unsubscribe();
      expect(removeEventListener).toHaveBeenCalledWith("change", listener);
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
