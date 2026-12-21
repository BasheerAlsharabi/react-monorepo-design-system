import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { App } from "./App";

describe("App", () => {
  it("renders workspace packages resolved from @rds/utils", () => {
    render(<App />);

    expect(screen.getByRole("heading", { name: "React Monorepo Design System" })).toBeVisible();
    expect(screen.getByText("@rds/utils")).toBeVisible();
    expect(screen.getByText("@rds/tsconfig (internal)")).toBeVisible();
  });

  it("toggles highlight class using cn from @rds/utils", async () => {
    const user = userEvent.setup();
    render(<App />);

    const section = screen.getByRole("region", { name: "Phase 1 — Monorepo Foundation" });
    const button = screen.getByRole("button", { name: "Toggle highlight (on)" });

    expect(section).toHaveClass("status-card", "status-card--highlighted");

    await user.click(button);

    expect(button).toHaveAccessibleName("Toggle highlight (off)");
    expect(section).toHaveClass("status-card");
    expect(section).not.toHaveClass("status-card--highlighted");
  });
});
