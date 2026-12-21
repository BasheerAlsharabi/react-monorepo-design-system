import { expect, test } from "@playwright/test";

test.describe("example-app", () => {
  test("supports Dashboard search, filtering, pagination, and state simulation", async ({
    page,
  }) => {
    await page.goto("http://localhost:4173");

    await expect(page.getByRole("heading", { name: "Component Registry Dashboard" })).toBeVisible();
    await expect(page.getByText("Page 1 of 3")).toBeVisible();

    await page.getByRole("button", { name: "Next" }).click();
    await expect(page.getByText("Page 2 of 3")).toBeVisible();

    await page.getByLabel("Search components").fill("Dialog");
    await expect(page.getByText("Showing 1 of 1 items")).toBeVisible();

    await page.getByLabel("Simulate state").selectOption("error");
    await expect(page.getByRole("alert")).toContainText("Failed to load registry data");

    await page.getByRole("button", { name: "Retry" }).click();
    await expect(page.getByText("Showing 1 of 1 items")).toBeVisible();

    await page.getByRole("button", { name: "dark" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  });

  test("opens and dismisses Dialog with Escape in Interactive tab", async ({ page }) => {
    await page.goto("http://localhost:4173");

    await page.getByRole("tab", { name: "Interactive" }).click();
    await page.getByRole("button", { name: "Open dialog" }).click();
    await expect(page.getByRole("dialog", { name: "Reset preferences?" })).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });
});

test.describe("docs", () => {
  test("renders live tokens and component API tables", async ({ page }) => {
    await page.goto("http://localhost:4175");

    await page.getByRole("button", { name: "Design Tokens" }).click();
    await expect(page.getByRole("heading", { name: "Semantic Colors" })).toBeVisible();
    await expect(page.getByText("--rds-color-surface-canvas")).toBeVisible();

    await page.getByRole("button", { name: "Components" }).click();
    await expect(page.getByRole("heading", { name: "Button" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Popover" })).toBeVisible();
  });
});

test.describe("playground", () => {
  test("updates Button preview and JSX snippet live", async ({ page }) => {
    await page.goto("http://localhost:4176");

    await page.getByLabel("Variant").selectOption("danger");
    await page.getByLabel("loading").check();

    const previewButton = page.getByRole("button", { name: "Click me" });
    await expect(previewButton).toHaveClass(/rds-btn--danger/);
    await expect(previewButton).toHaveAttribute("aria-busy", "true");
    await expect(page.getByLabel("Generated JSX snippet")).toContainText('variant="danger"');
    await expect(page.getByLabel("Generated JSX snippet")).toContainText("loading");
  });
});
