import { ThemeProvider } from "@rds/theme/react";
import { render, screen, within } from "@testing-library/react";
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
    const list = within(screen.getByRole("list"));
    expect(list.getByText("@rds/tokens")).toBeVisible();
    expect(list.getByText("@rds/theme")).toBeVisible();
    expect(list.getByText("@rds/ui")).toBeVisible();
    expect(list.getByText("@rds/utils")).toBeVisible();
    expect(list.getByText("@rds/tsconfig (internal)")).toBeVisible();
  });

  it("toggles highlight state on Card via Button from @rds/ui", async () => {
    const user = userEvent.setup();
    renderApp();

    const section = screen.getByRole("region", { name: "Phase 6 — Advanced Components" });
    const button = screen.getByRole("button", { name: "Toggle highlight (on)" });

    expect(section).toHaveClass("rds-card", "rds-card--highlighted");

    await user.click(button);

    expect(button).toHaveAccessibleName("Toggle highlight (off)");
    expect(section).toHaveClass("rds-card");
    expect(section).not.toHaveClass("rds-card--highlighted");
  });

  it("shows validation error on Input and clears it with Button", async () => {
    const user = userEvent.setup();
    renderApp();

    const input = screen.getByLabelText("Your name");
    const clearButton = screen.getByRole("button", { name: "Clear input" });
    expect(clearButton).toBeDisabled();

    await user.type(input, "A");
    expect(screen.getByRole("alert")).toHaveTextContent("Enter at least 2 characters.");
    expect(clearButton).toBeEnabled();

    await user.click(clearButton);
    expect(input).toHaveValue("");
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("navigates Tabs and opens Dialog", async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(screen.getByRole("tab", { name: "Interactive" }));
    await user.click(screen.getByRole("button", { name: "Open dialog" }));

    expect(screen.getByRole("dialog", { name: "Reset preferences?" })).toBeVisible();

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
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
