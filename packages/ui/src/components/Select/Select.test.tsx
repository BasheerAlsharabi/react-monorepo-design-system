import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { describe, expect, it } from "vitest";
import { Select } from "./Select.js";

describe("Select", () => {
  it("renders options, associates label, and updates selection", async () => {
    const user = userEvent.setup();
    render(
      <Select
        label="Density"
        defaultValue="md"
        options={[
          { value: "sm", label: "Compact" },
          { value: "md", label: "Default" },
          { value: "lg", label: "Comfortable" },
        ]}
      />,
    );

    const select = screen.getByLabelText("Density");
    expect(select).toHaveValue("md");

    await user.selectOptions(select, "lg");
    expect(select).toHaveValue("lg");
  });

  it("links hint and error via aria-describedby and forwards ref", () => {
    const ref = createRef<HTMLSelectElement>();
    render(
      <Select
        ref={ref}
        id="role"
        label="Role"
        hint="Pick a role"
        error="Role is required"
        options={[{ value: "dev", label: "Developer" }]}
      />,
    );

    const select = screen.getByLabelText("Role");
    expect(ref.current).toBeInstanceOf(HTMLSelectElement);
    expect(select).toHaveAttribute("aria-invalid", "true");
    expect(select).toHaveAttribute("aria-describedby", "role-hint role-error");
    expect(screen.getByRole("alert")).toHaveTextContent("Role is required");
  });
});
