import { ThemeProvider } from "@rds/theme/react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { App } from "./App";

function renderPlayground() {
  return render(
    <ThemeProvider defaultPreference="light" storageKey="rds-pg-theme-test">
      <App />
    </ThemeProvider>,
  );
}

describe("@rds/playground", () => {
  it("updates Button preview and JSX snippet when variant changes", async () => {
    const user = userEvent.setup();
    renderPlayground();

    await user.selectOptions(screen.getByLabelText("Variant"), "danger");

    expect(screen.getByRole("button", { name: "Click me" })).toHaveClass("rds-btn--danger");
    expect(screen.getByLabelText("Generated JSX snippet")).toHaveTextContent('variant="danger"');
  });

  it("switches previewed component to Dialog and opens modal", async () => {
    const user = userEvent.setup();
    renderPlayground();

    await user.selectOptions(screen.getByLabelText("Component"), "Dialog");
    await user.click(screen.getByRole("button", { name: "Open Dialog" }));

    expect(screen.getByRole("dialog", { name: "Dialog Preview" })).toBeVisible();
  });

  it("previews extended components including Alert and Switch", async () => {
    const user = userEvent.setup();
    renderPlayground();

    await user.selectOptions(screen.getByLabelText("Component"), "Alert");
    await user.selectOptions(screen.getByLabelText("Tone"), "danger");
    expect(screen.getByRole("alert")).toHaveTextContent("Heads up");

    await user.selectOptions(screen.getByLabelText("Component"), "Switch");
    const toggle = screen.getByRole("switch", { name: "Enable feature" });
    expect(toggle).toHaveAttribute("aria-checked", "false");
    await user.click(toggle);
    expect(toggle).toHaveAttribute("aria-checked", "true");
  });
});
