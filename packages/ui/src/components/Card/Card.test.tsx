import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Card, CardBody, CardFooter, CardHeader } from "./Card.js";

describe("Card", () => {
  it("renders compound sections with default classes", () => {
    render(
      <Card>
        <CardHeader>Header</CardHeader>
        <CardBody>Body</CardBody>
        <CardFooter>Footer</CardFooter>
      </Card>,
    );

    const header = screen.getByText("Header");
    expect(header.parentElement).toHaveClass(
      "rds-card",
      "rds-card--default",
      "rds-card--padding-md",
    );
    expect(header).toHaveClass("rds-card__header");
    expect(screen.getByText("Body")).toHaveClass("rds-card__body");
    expect(screen.getByText("Footer")).toHaveClass("rds-card__footer");
  });

  it("supports semantic section element, variants, padding, and highlighted state", () => {
    render(
      <Card as="section" aria-label="Summary" variant="elevated" padding="lg" highlighted>
        <CardBody>Details</CardBody>
      </Card>,
    );

    expect(screen.getByRole("region", { name: "Summary" })).toHaveClass(
      "rds-card--elevated",
      "rds-card--padding-lg",
      "rds-card--highlighted",
    );
  });
});
