import type { ThemePreference } from "@rds/theme";
import { useTheme } from "@rds/theme/react";
import { primitiveColors, radii, spacing } from "@rds/tokens";
import { Button, Card, CardBody, CardHeader, Text } from "@rds/ui";
import { useState } from "react";
import { componentDocs } from "./data/catalog";

type SectionId =
  "getting-started" | "architecture" | "tokens" | "theming" | "components" | "icons-hooks" | "a11y";

const navItems: Array<{ id: SectionId; label: string }> = [
  { id: "getting-started", label: "Getting Started" },
  { id: "architecture", label: "Architecture" },
  { id: "tokens", label: "Design Tokens" },
  { id: "theming", label: "Theming" },
  { id: "components", label: "Components" },
  { id: "icons-hooks", label: "Icons & Hooks" },
  { id: "a11y", label: "Accessibility" },
];

const themeOptions: ThemePreference[] = ["light", "dark", "system"];

const semanticSwatchNames = [
  { name: "surface.canvas", variable: "--rds-color-surface-canvas" },
  { name: "surface.default", variable: "--rds-color-surface-default" },
  { name: "surface.subtle", variable: "--rds-color-surface-subtle" },
  { name: "text.primary", variable: "--rds-color-text-primary" },
  { name: "text.secondary", variable: "--rds-color-text-secondary" },
  { name: "action.primary", variable: "--rds-color-action-primary" },
  { name: "status.success", variable: "--rds-color-status-success" },
  { name: "status.warning", variable: "--rds-color-status-warning" },
  { name: "status.danger", variable: "--rds-color-status-danger" },
];

export function App() {
  const [section, setSection] = useState<SectionId>("getting-started");
  const { preference, resolvedTheme, setPreference } = useTheme();

  return (
    <div className="docs-layout">
      <aside className="docs-sidebar" aria-label="Documentation navigation">
        <div>
          <Text as="h2" size="lg" weight="bold">
            RDS Docs
          </Text>
          <Text size="xs" tone="muted">
            React Monorepo Design System
          </Text>
        </div>

        <nav className="docs-nav">
          {navItems.map((item) => (
            <Button
              key={item.id}
              variant={section === item.id ? "primary" : "ghost"}
              size="sm"
              className="docs-nav__item"
              aria-current={section === item.id ? "page" : undefined}
              onClick={() => setSection(item.id)}
            >
              {item.label}
            </Button>
          ))}
        </nav>
      </aside>

      <main className="docs-main">
        <header className="docs-topbar">
          <Text as="h1" size="2xl" weight="bold">
            {navItems.find((item) => item.id === section)?.label}
          </Text>

          <div className="docs-theme-switch" role="group" aria-label="Theme preference">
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

        {section === "getting-started" && (
          <Card>
            <CardHeader>
              <Text as="h2" size="xl" weight="semibold">
                Quick Start
              </Text>
              <Text size="sm" tone="secondary">
                Consume published workspace packages via their public exports and CSS layers.
              </Text>
            </CardHeader>
            <CardBody>
              <pre className="docs-code">
                {`import "@rds/tokens/tokens.css";
import "@rds/theme/themes.css";
import "@rds/ui/styles.css";
import { ThemeProvider } from "@rds/theme/react";
import { Button } from "@rds/ui";`}
              </pre>
              <Text size="sm" tone="muted">
                Active theme: <code>{resolvedTheme}</code> ({preference})
              </Text>
            </CardBody>
          </Card>
        )}

        {section === "architecture" && (
          <Card>
            <CardHeader>
              <Text as="h2" size="xl" weight="semibold">
                Dependency Direction
              </Text>
            </CardHeader>
            <CardBody>
              <pre className="docs-code">
                {`apps/docs ─────────────┐
apps/playground ───────┼────> packages/ui ──> packages/utils
apps/example-app ──────┘      ├──> packages/theme ──> packages/tokens
                              ├──> packages/icons
                              ├──> packages/hooks
                              └──> packages/utils`}
              </pre>
              <Text size="sm" tone="secondary">
                Applications consume packages strictly through built <code>dist/</code> exports.
                Packages never import from apps, and circular dependencies are disallowed.
              </Text>
            </CardBody>
          </Card>
        )}

        {section === "tokens" && (
          <>
            <Card>
              <CardHeader>
                <Text as="h2" size="xl" weight="semibold">
                  Semantic Colors
                </Text>
                <Text size="sm" tone="muted">
                  Switch themes above to see semantic tokens update live.
                </Text>
              </CardHeader>
              <CardBody>
                <div className="docs-swatch-grid">
                  {semanticSwatchNames.map((swatch) => (
                    <div key={swatch.name} className="docs-swatch">
                      <div
                        className="docs-swatch__color"
                        style={{ backgroundColor: `var(${swatch.variable})` }}
                      />
                      <div className="docs-swatch__meta">
                        <Text size="xs" weight="semibold">
                          {swatch.name}
                        </Text>
                        <Text size="xs" tone="muted">
                          <code>{swatch.variable}</code>
                        </Text>
                      </div>
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>

            <Card>
              <CardHeader>
                <Text as="h2" size="xl" weight="semibold">
                  Primitive Blue Scale &amp; Spacing
                </Text>
              </CardHeader>
              <CardBody>
                <div className="docs-swatch-grid">
                  {Object.entries(primitiveColors.blue).map(([step, hex]) => (
                    <div key={step} className="docs-swatch">
                      <div className="docs-swatch__color" style={{ backgroundColor: hex }} />
                      <div className="docs-swatch__meta">
                        <Text size="xs" weight="semibold">
                          blue.{step}
                        </Text>
                        <Text size="xs" tone="muted">
                          <code>{hex}</code>
                        </Text>
                      </div>
                    </div>
                  ))}
                </div>

                {Object.entries(spacing).map(([key, value]) => (
                  <div key={key} className="docs-space-row">
                    <Text size="xs" tone="muted" style={{ width: "5rem" }}>
                      <code>space.{key}</code>
                    </Text>
                    <div className="docs-space-bar" style={{ width: value }} />
                    <Text size="xs">{value}</Text>
                  </div>
                ))}

                <Text size="xs" tone="muted">
                  Radii:{" "}
                  {Object.entries(radii)
                    .map(([k, v]) => `${k}=${v}`)
                    .join(", ")}
                </Text>
              </CardBody>
            </Card>
          </>
        )}

        {section === "theming" && (
          <Card>
            <CardHeader>
              <Text as="h2" size="xl" weight="semibold">
                Custom Themes
              </Text>
            </CardHeader>
            <CardBody>
              <Text size="sm" tone="secondary">
                Extend <code>lightTheme</code> or <code>darkTheme</code> with{" "}
                <code>createTheme()</code> and emit CSS variables using <code>themeToCss()</code>.
                Selectors use <code>:root[data-theme=&quot;...&quot;]</code> so import order never
                overrides active themes.
              </Text>
              <pre className="docs-code">
                {`import { createTheme, lightTheme, themeToCss } from "@rds/theme";
import { primitiveColors } from "@rds/tokens";

const brandTheme = createTheme({
  name: "ocean",
  extends: lightTheme,
  colors: { action: { primary: primitiveColors.blue[800] } },
});

const css = themeToCss(brandTheme);`}
              </pre>
            </CardBody>
          </Card>
        )}

        {section === "components" &&
          componentDocs.map((doc) => (
            <Card key={doc.name}>
              <CardHeader>
                <Text as="h2" size="xl" weight="semibold">
                  {doc.name}
                </Text>
                <Text size="sm" tone="secondary">
                  {doc.group} — {doc.summary}
                </Text>
                <Text size="xs" tone="muted">
                  Accessibility: {doc.a11y}
                </Text>
              </CardHeader>
              <CardBody>
                <pre className="docs-code">{doc.usage}</pre>
                <div className="docs-table-wrap">
                  <table className="docs-table">
                    <thead>
                      <tr>
                        <th>Prop</th>
                        <th>Type</th>
                        <th>Default</th>
                        <th>Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      {doc.props.map((prop) => (
                        <tr key={prop.name}>
                          <td>
                            <code>{prop.name}</code>
                          </td>
                          <td>
                            <code>{prop.type}</code>
                          </td>
                          <td>
                            <code>{prop.defaultValue}</code>
                          </td>
                          <td>{prop.description}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardBody>
            </Card>
          ))}

        {section === "icons-hooks" && (
          <>
            <Card>
              <CardHeader>
                <Text as="h2" size="xl" weight="semibold">
                  @rds/icons
                </Text>
                <Text size="sm" tone="secondary">
                  11 accessible inline SVG icons plus the <code>createIcon()</code> factory. Omit{" "}
                  <code>label</code> for decorative icons (<code>aria-hidden=&quot;true&quot;</code>
                  ) or provide <code>label</code> for standalone icons (
                  <code>role=&quot;img&quot;</code>
                  ).
                </Text>
              </CardHeader>
              <CardBody>
                <pre className="docs-code">
                  {`import { SearchIcon, SunIcon, MoonIcon, CheckIcon } from "@rds/icons";

<SearchIcon size="sm" />
<CheckIcon size={18} label="Completed" />`}
                </pre>
              </CardBody>
            </Card>

            <Card>
              <CardHeader>
                <Text as="h2" size="xl" weight="semibold">
                  @rds/hooks
                </Text>
                <Text size="sm" tone="secondary">
                  Reusable React hooks with React as a <code>peerDependency</code>.
                </Text>
              </CardHeader>
              <CardBody>
                <pre className="docs-code">
                  {`import { useControllableState, useDisclosure, useMediaQuery } from "@rds/hooks";

const dialog = useDisclosure(false);
const isDesktop = useMediaQuery("(min-width: 768px)");`}
                </pre>
              </CardBody>
            </Card>
          </>
        )}

        {section === "a11y" && (
          <Card>
            <CardHeader>
              <Text as="h2" size="xl" weight="semibold">
                Accessibility Principles
              </Text>
            </CardHeader>
            <CardBody>
              <Text size="sm" tone="secondary">
                Every component starts from semantic HTML, associates labels and descriptions with{" "}
                <code>useId()</code>, maintains visible <code>:focus-visible</code> indicators,
                supports keyboard navigation (Arrows/Home/End/Escape), restores focus after modal or
                popover dismissal, and respects <code>prefers-reduced-motion</code>.
              </Text>
            </CardBody>
          </Card>
        )}
      </main>
    </div>
  );
}
