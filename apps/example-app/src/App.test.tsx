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

  it("supports Dashboard search, filtering, pagination, and loading/error/empty states", async () => {
    const user = userEvent.setup();
    renderApp();

    expect(screen.getByRole("heading", { name: "Component Registry Dashboard" })).toBeVisible();
    expect(screen.getByText("Page 1 of 3")).toBeVisible();

    await user.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByText("Page 2 of 3")).toBeVisible();

    await user.type(screen.getByLabelText("Search components"), "Dialog");
    expect(screen.getByText("Dialog")).toBeVisible();
    expect(screen.getByText("Showing 1 of 1 items")).toBeVisible();

    await user.selectOptions(screen.getByLabelText("Simulate state"), "loading");
    expect(screen.getByText("Fetching component metadata...")).toBeVisible();

    await user.selectOptions(screen.getByLabelText("Simulate state"), "error");
    expect(screen.getByRole("alert")).toHaveTextContent("Failed to load registry data");

    await user.click(screen.getByRole("button", { name: "Retry" }));
    expect(screen.getByText("Dialog")).toBeVisible();

    await user.selectOptions(screen.getByLabelText("Simulate state"), "empty");
    expect(screen.getByText("No matching components")).toBeVisible();
  });

  it("supports TanStack Table sorting, row selection, and column visibility", async () => {
    const user = userEvent.setup();
    renderApp();

    // Sort by Component name ascending -> "Alert" appears first.
    await user.click(screen.getByRole("button", { name: "Component" }));
    const firstRow = screen.getAllByRole("row")[1];
    expect(firstRow).toHaveTextContent("Alert");
    expect(screen.getByRole("columnheader", { name: "Component" })).toHaveAttribute(
      "aria-sort",
      "ascending",
    );

    // Toggle column visibility for Accessibility.
    const a11yToggle = screen.getByRole("checkbox", { name: "Accessibility" });
    expect(screen.getByRole("columnheader", { name: "Accessibility" })).toBeVisible();
    await user.click(a11yToggle);
    expect(screen.queryByRole("columnheader", { name: "Accessibility" })).not.toBeInTheDocument();

    // Select all rows on the current page (4 items).
    await user.click(screen.getByRole("checkbox", { name: "Select page" }));
    expect(screen.getByText("Showing 4 of 12 items (4 selected)")).toBeVisible();
  });

  it("renders workspace packages resolved from public exports in Overview tab", async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(screen.getByRole("tab", { name: "Overview" }));
    const list = within(screen.getByRole("list"));
    expect(list.getByText("@rds/tokens")).toBeVisible();
    expect(list.getByText("@rds/theme")).toBeVisible();
    expect(list.getByText("@rds/ui")).toBeVisible();
    expect(list.getByText("@rds/icons")).toBeVisible();
    expect(list.getByText("@rds/hooks")).toBeVisible();
    expect(list.getByText("@rds/utils")).toBeVisible();
  });

  it("toggles highlight state and validates Input in Overview tab", async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(screen.getByRole("tab", { name: "Overview" }));
    const section = screen.getByRole("region", { name: "Workspace Overview" });
    await user.click(screen.getByRole("button", { name: "Toggle highlight (on)" }));
    expect(section).not.toHaveClass("rds-card--highlighted");

    const input = screen.getByLabelText("Your name");
    await user.type(input, "A");
    expect(screen.getByRole("alert")).toHaveTextContent("Enter at least 2 characters.");
    await user.click(screen.getByRole("button", { name: "Clear input" }));
    expect(input).toHaveValue("");
  });

  it("navigates to Interactive tab and opens Dialog with useDisclosure", async () => {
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
    await user.click(screen.getByRole("button", { name: "dark" }));
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
  });
});
