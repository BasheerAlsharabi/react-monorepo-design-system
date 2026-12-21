import type { ThemePreference } from "@rds/theme";
import { useTheme } from "@rds/theme/react";
import { Button, Text } from "@rds/ui";
import { Link, Outlet } from "@tanstack/react-router";

const themeOptions: ThemePreference[] = ["light", "dark", "system"];

export function RootLayout() {
  const { preference, setPreference } = useTheme();

  return (
    <div className="app-frame">
      <header className="portal-header">
        <div className="portal-header__inner">
          <Link to="/" className="portal-brand">
            <Text as="span" size="lg" weight="bold">
              RDS Portal
            </Text>
          </Link>

          <nav className="portal-topnav" aria-label="Primary navigation">
            <Link
              to="/"
              className="portal-topnav__link"
              activeProps={{ className: "portal-topnav__link portal-topnav__link--active" }}
              activeOptions={{ exact: true }}
            >
              Projects
            </Link>
            <Link
              to="/docs"
              className="portal-topnav__link"
              activeProps={{ className: "portal-topnav__link portal-topnav__link--active" }}
            >
              Docs
            </Link>
            <Link
              to="/playground"
              className="portal-topnav__link"
              activeProps={{ className: "portal-topnav__link portal-topnav__link--active" }}
            >
              Playground
            </Link>
          </nav>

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
        </div>
      </header>

      <main className="portal-main">
        <Outlet />
      </main>
    </div>
  );
}
