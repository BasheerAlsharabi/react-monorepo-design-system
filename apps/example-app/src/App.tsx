import type { ThemePreference } from "@rds/theme";
import { useTheme } from "@rds/theme/react";
import { Button, Card, CardBody, CardFooter, CardHeader, Input, Text } from "@rds/ui";
import { cn, isDefined } from "@rds/utils";
import { useState } from "react";

const rawPackages: Array<string | null | undefined> = [
  "@rds/tokens",
  "@rds/theme",
  "@rds/ui",
  "@rds/utils",
  null,
  "@rds/tsconfig (internal)",
  undefined,
];

const linkedPackages = rawPackages.filter(isDefined);
const themeOptions: ThemePreference[] = ["light", "dark", "system"];

export function App() {
  const [highlighted, setHighlighted] = useState(true);
  const [name, setName] = useState("");
  const { preference, resolvedTheme, setPreference } = useTheme();

  const nameError = name.trim().length === 1 ? "Enter at least 2 characters." : undefined;

  return (
    <main className="app-shell">
      <header className="app-header">
        <div>
          <Text as="h1" size="3xl" weight="bold">
            React Monorepo Design System
          </Text>
          <Text tone="secondary">
            Consumer app verifying workspace linking, public package <code>exports</code>, tokens,
            runtime theming, and core UI components.
          </Text>
        </div>

        <div className="theme-controls" role="group" aria-label="Theme preference">
          {themeOptions.map((option) => (
            <Button
              key={option}
              size="sm"
              variant={preference === option ? "primary" : "ghost"}
              aria-pressed={preference === option}
              onClick={() => setPreference(option)}
            >
              {option}
            </Button>
          ))}
        </div>
      </header>

      <Card as="section" highlighted={highlighted} aria-labelledby="workspace-status-heading">
        <CardHeader>
          <Text as="h2" id="workspace-status-heading" size="xl" weight="semibold">
            Phase 5 — UI Core
          </Text>
          <Text size="sm" tone="muted">
            Active theme: <code>{resolvedTheme}</code> (preference: <code>{preference}</code>)
          </Text>
        </CardHeader>

        <CardBody>
          <Text size="sm" tone="secondary">
            Active workspace packages resolved via public API:
          </Text>
          <ul className="package-list">
            {linkedPackages.map((pkg) => (
              <li key={pkg}>
                <code>{pkg}</code>
              </li>
            ))}
          </ul>

          <Input
            label="Your name"
            placeholder="Type your name..."
            hint="Used to preview Input validation states from @rds/ui."
            error={nameError}
            value={name}
            onChange={(event) => setName(event.target.value)}
          />

          <Text size="sm" tone="secondary">
            Computed className:{" "}
            <code>{cn("status-card", { "status-card--highlighted": highlighted })}</code>
          </Text>
        </CardBody>

        <CardFooter>
          <Button variant="secondary" onClick={() => setHighlighted((prev) => !prev)}>
            Toggle highlight ({highlighted ? "on" : "off"})
          </Button>
          <Button variant="ghost" onClick={() => setName("")} disabled={name.length === 0}>
            Clear input
          </Button>
        </CardFooter>
      </Card>
    </main>
  );
}
