import { cn, isDefined } from "@rds/utils";
import { useState } from "react";

const rawPackages: Array<string | null | undefined> = [
  "@rds/utils",
  null,
  "@rds/tsconfig (internal)",
  undefined,
];

const linkedPackages = rawPackages.filter(isDefined);

export function App() {
  const [highlighted, setHighlighted] = useState(true);

  return (
    <main className="app-shell">
      <header>
        <h1>React Monorepo Design System</h1>
        <p>
          Consumer app verifying workspace linking, public package <code>exports</code>, and
          TypeScript declarations.
        </p>
      </header>

      <section
        className={cn("status-card", {
          "status-card--highlighted": highlighted,
        })}
        aria-labelledby="workspace-status-heading"
      >
        <h2 id="workspace-status-heading">Phase 1 — Monorepo Foundation</h2>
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

        <button type="button" onClick={() => setHighlighted((prev) => !prev)}>
          Toggle highlight ({highlighted ? "on" : "off"})
        </button>
      </section>
    </main>
  );
}
