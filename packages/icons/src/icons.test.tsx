import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CheckIcon, SearchIcon } from "./index.js";

describe("@rds/icons", () => {
  it("renders decorative icons as aria-hidden by default with mapped sizes", () => {
    const { container } = render(<SearchIcon size="lg" />);
    const svg = container.querySelector("svg");

    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(svg).toHaveAttribute("width", "24");
    expect(svg).toHaveAttribute("height", "24");
    expect(svg).not.toHaveAttribute("role");
  });

  it("exposes role='img' and aria-label when label is provided", () => {
    render(<CheckIcon size={18} label="Completed" />);
    const icon = screen.getByRole("img", { name: "Completed" });

    expect(icon).toHaveAttribute("width", "18");
    expect(icon).toHaveAttribute("height", "18");
    expect(icon).not.toHaveAttribute("aria-hidden");
  });
});
