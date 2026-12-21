import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Tab, TabList, TabPanel, Tabs } from "./Tabs.js";

function renderTabs() {
  return render(
    <Tabs defaultValue="overview">
      <TabList aria-label="Sections">
        <Tab value="overview">Overview</Tab>
        <Tab value="tokens" disabled>
          Tokens
        </Tab>
        <Tab value="api">API</Tab>
        <Tab value="a11y">Accessibility</Tab>
      </TabList>
      <TabPanel value="overview">Overview content</TabPanel>
      <TabPanel value="tokens">Tokens content</TabPanel>
      <TabPanel value="api">API content</TabPanel>
      <TabPanel value="a11y">Accessibility content</TabPanel>
    </Tabs>,
  );
}

describe("Tabs", () => {
  it("links tabs to tabpanels and activates clicked tabs", async () => {
    const user = userEvent.setup();
    renderTabs();

    const overviewTab = screen.getByRole("tab", { name: "Overview" });
    const apiTab = screen.getByRole("tab", { name: "API" });

    expect(overviewTab).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("Overview content")).toBeVisible();
    expect(screen.getByText("API content")).not.toBeVisible();

    await user.click(apiTab);

    expect(apiTab).toHaveAttribute("aria-selected", "true");
    expect(overviewTab).toHaveAttribute("aria-selected", "false");
    expect(screen.getByText("API content")).toBeVisible();
  });

  it("supports arrow, Home, and End keyboard navigation while skipping disabled tabs", async () => {
    const user = userEvent.setup();
    renderTabs();

    const overviewTab = screen.getByRole("tab", { name: "Overview" });
    const apiTab = screen.getByRole("tab", { name: "API" });
    const a11yTab = screen.getByRole("tab", { name: "Accessibility" });

    overviewTab.focus();
    await user.keyboard("{ArrowRight}");
    expect(apiTab).toHaveFocus();
    expect(apiTab).toHaveAttribute("aria-selected", "true");

    await user.keyboard("{End}");
    expect(a11yTab).toHaveFocus();
    expect(a11yTab).toHaveAttribute("aria-selected", "true");

    await user.keyboard("{Home}");
    expect(overviewTab).toHaveFocus();
    expect(overviewTab).toHaveAttribute("aria-selected", "true");

    await user.keyboard("{ArrowLeft}");
    expect(a11yTab).toHaveFocus();
    expect(a11yTab).toHaveAttribute("aria-selected", "true");
  });
});
