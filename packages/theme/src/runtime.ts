import type { ThemeMode, ThemePreference } from "./contract.js";

export const THEME_ATTRIBUTE = "data-theme";
export const DEFAULT_STORAGE_KEY = "rds-theme";
const DARK_QUERY = "(prefers-color-scheme: dark)";

export function isThemePreference(value: unknown): value is ThemePreference {
  return value === "light" || value === "dark" || value === "system";
}

export function getSystemTheme(): ThemeMode {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return "light";
  }
  return window.matchMedia(DARK_QUERY).matches ? "dark" : "light";
}

export function resolveTheme(
  preference: ThemePreference,
  systemTheme: ThemeMode = getSystemTheme(),
): ThemeMode {
  return preference === "system" ? systemTheme : preference;
}

export function readStoredTheme(storageKey = DEFAULT_STORAGE_KEY): ThemePreference | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const raw = window.localStorage.getItem(storageKey);
    return isThemePreference(raw) ? raw : null;
  } catch {
    return null;
  }
}

export function persistTheme(preference: ThemePreference, storageKey = DEFAULT_STORAGE_KEY): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(storageKey, preference);
  } catch {
    // Ignore storage quota or privacy-mode errors.
  }
}

export function applyTheme(themeName: string, target?: HTMLElement): void {
  const element =
    target ?? (typeof document !== "undefined" ? document.documentElement : undefined);
  if (!element) {
    return;
  }
  element.setAttribute(THEME_ATTRIBUTE, themeName);
}

export function watchSystemTheme(onChange: (mode: ThemeMode) => void): () => void {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return () => {};
  }

  const mediaQuery = window.matchMedia(DARK_QUERY);
  const handleChange = (event: MediaQueryListEvent) => {
    onChange(event.matches ? "dark" : "light");
  };

  mediaQuery.addEventListener("change", handleChange);
  return () => {
    mediaQuery.removeEventListener("change", handleChange);
  };
}
