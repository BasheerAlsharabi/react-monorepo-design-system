import type { ThemePreference } from "@rds/theme";
import { useTheme } from "@rds/theme/react";
import { cn, isDefined } from "@rds/utils";
import { useState } from "react";

const rawPackages: Array<string | null | undefined> = [
  "@rds/tokens",
  "@rds/theme",
  "@rds/utils",
  null,
  "@rds/tsconfig (internal)",
  undefined,
];

const linkedPackages = rawPackages.filter(isDefined);
const themeOptions: ThemePreference[] = ["light", "dark", "system"];

export function App() {
  const [highlighted, setHighlighted] = useState(true);
  const { preference, resolvedTheme, setPreference } = useTheme();

  return (
    <main className="app-shell">
      <header className="app-header">
        <div>
          <h1>React Monorepo Design System</h1>
          <p className="app-header__subtitle">
            Consumer app verifying workspace linking, public package <code>exports</code>, design
            tokens, and runtime theming.
          </p>
        </div>

        <div className="theme-controls" role="group" aria-label="Theme preference">
          {themeOptions.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={preference === option}
              className={cn("control-button", {
                "control-button--active": preference === option,
              })}
              onClick={() => setPreference(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </header>

      <section
        className={cn("status-card", {
          "status-card--highlighted": highlighted,
        })}
        aria-labelledby="workspace-status-heading"
      >
        <h2 id="workspace-status-heading">Phase 4 — Theme System</h2>
        <p className="muted">
          Active theme: <code>{resolvedTheme}</code> (preference: <code>{preference}</code>)
        </p>
        <p>Active workspace packages resolved via public API:</p>
        <ul className="package-list">
          {linkedPackages.map((pkg) => (
            <li key={pkg}>
              <code>{pkg}</code>
            </li>
          ))}
        </ul>

        <p>
          Computed className:{" "}
          <code>{cn("status-card", { "status-card--highlighted": highlighted })}</code>
        </p>

        <button
          type="button"
          className="control-button"
          onClick={() => setHighlighted((prev) => !prev)}
        >
          Toggle highlight ({highlighted ? "on" : "off"})
        </button>
      </section>
    </main>
  );
}
