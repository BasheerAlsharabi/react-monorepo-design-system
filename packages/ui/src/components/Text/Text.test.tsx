import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Text } from "./Text.js";

describe("Text", () => {
  it("renders a paragraph with default typography classes", () => {
    render(<Text>Hello world</Text>);

    const el = screen.getByText("Hello world");
    expect(el.tagName).toBe("P");
    expect(el).toHaveClass(
      "rds-text",
      "rds-text--size-base",
      "rds-text--weight-regular",
      "rds-text--tone-primary",
      "rds-text--align-start",
    );
  });

  it("supports semantic element override via as prop", () => {
    render(
      <Text as="h2" size="2xl" weight="bold" tone="secondary" align="center">
        Section Title
      </Text>,
    );

    const heading = screen.getByRole("heading", { level: 2, name: "Section Title" });
    expect(heading).toHaveClass(
      "rds-text--size-2xl",
      "rds-text--weight-bold",
      "rds-text--tone-secondary",
      "rds-text--align-center",
    );
  });
});
