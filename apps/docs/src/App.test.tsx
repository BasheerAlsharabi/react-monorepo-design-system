import { ThemeProvider } from "@rds/theme/react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { App } from "./App";

function renderDocs() {
  return render(
    <ThemeProvider defaultPreference="light" storageKey="rds-docs-theme-test">
      <App />
    </ThemeProvider>,
  );
}

describe("@rds/docs", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.removeAttribute("data-theme");
  });

  it("navigates to Design Tokens and Components sections", async () => {
    const user = userEvent.setup();
    renderDocs();

    expect(screen.getByRole("heading", { name: "Getting Started" })).toBeVisible();

    await user.click(screen.getByRole("button", { name: "Design Tokens" }));
    expect(screen.getByRole("heading", { name: "Semantic Colors" })).toBeVisible();
    expect(screen.getByText("--rds-color-surface-canvas")).toBeVisible();

    await user.click(screen.getByRole("button", { name: "Components" }));
    expect(screen.getByRole("heading", { name: "Button" })).toBeVisible();
    expect(screen.getByRole("heading", { name: "Popover" })).toBeVisible();
    expect(screen.getByRole("heading", { name: "Switch" })).toBeVisible();
    expect(screen.getByRole("heading", { name: "Badge" })).toBeVisible();

    await user.click(screen.getByRole("button", { name: "Icons & Hooks" }));
    expect(screen.getByRole("heading", { name: "@rds/icons" })).toBeVisible();
    expect(screen.getByRole("heading", { name: "@rds/hooks" })).toBeVisible();
  });

  it("switches theme at runtime", async () => {
    const user = userEvent.setup();
    renderDocs();

    await user.click(screen.getByRole("button", { name: "dark" }));
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
  });
});
