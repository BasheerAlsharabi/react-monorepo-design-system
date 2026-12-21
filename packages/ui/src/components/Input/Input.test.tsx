import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { describe, expect, it } from "vitest";
import { Input } from "./Input.js";

describe("Input", () => {
  it("associates label with input via generated id and accepts typing", async () => {
    const user = userEvent.setup();
    render(<Input label="Email address" placeholder="you@example.com" />);

    const input = screen.getByLabelText("Email address");
    await user.type(input, "dev@rds.local");

    expect(input).toHaveValue("dev@rds.local");
    expect(input).not.toHaveAttribute("aria-invalid");
  });

  it("links hint and error messages through aria-describedby and marks aria-invalid", () => {
    render(
      <Input
        id="username"
        label="Username"
        hint="Use letters and numbers only."
        error="Username is required."
        size="lg"
      />,
    );

    const input = screen.getByLabelText("Username");
    const alert = screen.getByRole("alert");

    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAttribute("aria-describedby", "username-hint username-error");
    expect(input).toHaveClass("rds-input--lg", "rds-input--error");
    expect(alert).toHaveTextContent("Username is required.");
    expect(screen.getByText("Use letters and numbers only.")).toHaveAttribute(
      "id",
      "username-hint",
    );
  });

  it("forwards ref to the underlying HTMLInputElement", () => {
    const ref = createRef<HTMLInputElement>();
    render(<Input ref={ref} label="Token" />);

    expect(ref.current).toBeInstanceOf(HTMLInputElement);
  });
});
