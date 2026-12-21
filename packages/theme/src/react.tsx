import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { ThemeMode, ThemePreference } from "./contract.js";
import {
  applyTheme,
  DEFAULT_STORAGE_KEY,
  getSystemTheme,
  persistTheme,
  readStoredTheme,
  resolveTheme,
  watchSystemTheme,
} from "./runtime.js";

export type ThemeContextValue = {
  preference: ThemePreference;
  resolvedTheme: ThemeMode;
  setPreference: (preference: ThemePreference) => void;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export type ThemeProviderProps = {
  children: ReactNode;
  defaultPreference?: ThemePreference;
  storageKey?: string;
  target?: HTMLElement;
};

export function ThemeProvider({
  children,
  defaultPreference = "system",
  storageKey = DEFAULT_STORAGE_KEY,
  target,
}: ThemeProviderProps) {
  const [preference, setPreferenceState] = useState<ThemePreference>(
    () => readStoredTheme(storageKey) ?? defaultPreference,
  );
  const [systemTheme, setSystemTheme] = useState<ThemeMode>(() => getSystemTheme());

  const resolvedTheme = resolveTheme(preference, systemTheme);

  useEffect(() => {
    applyTheme(resolvedTheme, target);
  }, [resolvedTheme, target]);

  useEffect(() => {
    if (preference !== "system") {
      return;
    }
    return watchSystemTheme(setSystemTheme);
  }, [preference]);

  const setPreference = (next: ThemePreference) => {
    setPreferenceState(next);
    persistTheme(next, storageKey);
  };

  const toggleTheme = () => {
    setPreference(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <ThemeContext.Provider value={{ preference, resolvedTheme, setPreference, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider.");
  }
  return context;
}
