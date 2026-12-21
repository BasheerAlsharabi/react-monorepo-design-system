import { ThemeProvider } from "@rds/theme/react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { App } from "./App";

function renderApp() {
  return render(
    <ThemeProvider defaultPreference="light" storageKey="rds-theme-test">
      <App />
    </ThemeProvider>,
  );
}

describe("App", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.removeAttribute("data-theme");
  });

  it("renders workspace packages resolved from public exports", () => {
    renderApp();

    expect(screen.getByRole("heading", { name: "React Monorepo Design System" })).toBeVisible();
    expect(screen.getByText("@rds/tokens")).toBeVisible();
    expect(screen.getByText("@rds/theme")).toBeVisible();
    expect(screen.getByText("@rds/utils")).toBeVisible();
    expect(screen.getByText("@rds/tsconfig (internal)")).toBeVisible();
  });

  it("toggles highlight class using cn from @rds/utils", async () => {
    const user = userEvent.setup();
    renderApp();

    const section = screen.getByRole("region", { name: "Phase 4 — Theme System" });
    const button = screen.getByRole("button", { name: "Toggle highlight (on)" });

    expect(section).toHaveClass("status-card", "status-card--highlighted");

    await user.click(button);

    expect(button).toHaveAccessibleName("Toggle highlight (off)");
    expect(section).toHaveClass("status-card");
    expect(section).not.toHaveClass("status-card--highlighted");
  });

  it("switches data-theme at runtime without reload", async () => {
    const user = userEvent.setup();
    renderApp();

    expect(document.documentElement).toHaveAttribute("data-theme", "light");

    const darkButton = screen.getByRole("button", { name: "dark" });
    await user.click(darkButton);

    expect(darkButton).toHaveAttribute("aria-pressed", "true");
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(window.localStorage.getItem("rds-theme-test")).toBe("dark");
  });
});
