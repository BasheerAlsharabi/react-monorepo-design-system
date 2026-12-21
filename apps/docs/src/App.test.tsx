import { ThemeProvider } from "@rds/theme/react";
import { createMemoryHistory } from "@tanstack/react-router";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { App } from "./App";

function renderDocs(initialPath = "/") {
  const history = createMemoryHistory({ initialEntries: [initialPath] });
  return render(
    <ThemeProvider defaultPreference="light" storageKey="rds-docs-theme-test">
      <App history={history} />
    </ThemeProvider>,
  );
}

describe("@rds/docs portal & TanStack Router", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.removeAttribute("data-theme");
  });

  it("renders all projects in the portal, supports search + filter + empty state reset", async () => {
    const user = userEvent.setup();
    renderDocs("/");

    expect(
      await screen.findByRole("heading", { name: "React Monorepo Design System" }),
    ).toBeVisible();
    expect(screen.getByRole("heading", { name: "Design System Docs" })).toBeVisible();
    expect(screen.getByRole("heading", { name: "@rds/ui" })).toBeVisible();
    expect(screen.getByRole("heading", { name: "@rds/utils" })).toBeVisible();

    await user.type(screen.getByLabelText("Search projects"), "dark-mode");
    expect(screen.getByRole("heading", { name: "@rds/theme" })).toBeVisible();
    expect(screen.queryByRole("heading", { name: "@rds/utils" })).not.toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText("Category"), "Application");
    expect(screen.getByText("No projects match your filters")).toBeVisible();

    await user.click(screen.getByRole("button", { name: "Reset filters" }));
    expect(screen.getByRole("heading", { name: "@rds/utils" })).toBeVisible();
  });

  it("handles invalid search params gracefully", async () => {
    renderDocs("/?category=invalid&status=unknown");

    expect(await screen.findByRole("heading", { name: "@rds/ui" })).toBeVisible();
    expect(screen.getByLabelText("Category")).toHaveValue("all");
    expect(screen.getByLabelText("Status")).toHaveValue("all");
  });

  it("navigates to /projects/$projectId and /docs sections", async () => {
    const user = userEvent.setup();
    renderDocs("/projects/ui");

    expect(await screen.findByRole("heading", { name: "@rds/ui" })).toBeVisible();
    await user.click(screen.getByRole("link", { name: "Open Docs" }));

    expect(await screen.findByRole("heading", { name: "Getting Started" })).toBeVisible();

    await user.click(screen.getByRole("button", { name: "Design Tokens" }));
    expect(await screen.findByRole("heading", { name: "Semantic Colors" })).toBeVisible();
    expect(screen.getByText("--rds-color-surface-canvas")).toBeVisible();

    await user.click(screen.getByRole("button", { name: "Components" }));
    expect(await screen.findByRole("heading", { name: "Button" })).toBeVisible();
    expect(screen.getByRole("heading", { name: "Switch" })).toBeVisible();
    expect(screen.getByRole("heading", { name: "Badge" })).toBeVisible();

    await user.click(screen.getByRole("button", { name: "Icons & Hooks" }));
    expect(await screen.findByRole("heading", { name: "@rds/icons" })).toBeVisible();
    expect(await screen.findByRole("heading", { name: "@rds/hooks" })).toBeVisible();
  });

  it("renders Playground route and 404 for unknown routes", async () => {
    renderDocs("/playground");
    expect(await screen.findByRole("heading", { name: "Interactive Playground" })).toBeVisible();

    renderDocs("/does-not-exist");
    expect(await screen.findByText("404 — Page not found")).toBeVisible();
  });

  it("switches theme at runtime", async () => {
    const user = userEvent.setup();
    renderDocs("/");

    await user.click(await screen.findByRole("button", { name: "dark" }));
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
  });
});
