import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { Alert } from "./Alert/Alert.js";
import { Badge } from "./Badge/Badge.js";
import { Checkbox } from "./Checkbox/Checkbox.js";
import { Divider } from "./Divider/Divider.js";
import { Skeleton } from "./Skeleton/Skeleton.js";
import { Spinner } from "./Spinner/Spinner.js";
import { Switch } from "./Switch/Switch.js";

function SwitchHarness() {
  const [checked, setChecked] = useState(false);
  return <Switch label="Enable alerts" checked={checked} onCheckedChange={setChecked} />;
}

describe("Extended UI components", () => {
  it("renders Badge with tone classes", () => {
    render(<Badge tone="success">Active</Badge>);
    expect(screen.getByText("Active")).toHaveClass("rds-badge", "rds-badge--success");
  });

  it("renders Divider with orientation", () => {
    render(<Divider orientation="vertical" />);
    expect(screen.getByRole("separator")).toHaveAttribute("aria-orientation", "vertical");
  });

  it("assigns role='status' to info/success Alerts and role='alert' to danger/warning", () => {
    const { rerender } = render(
      <Alert tone="info" title="FYI">
        Saved draft
      </Alert>,
    );
    expect(screen.getByRole("status")).toHaveTextContent("Saved draft");

    rerender(
      <Alert tone="danger" title="Error">
        Request failed
      </Alert>,
    );
    expect(screen.getByRole("alert")).toHaveTextContent("Request failed");
  });

  it("renders Spinner with accessible label and Skeleton as aria-hidden", () => {
    const { container } = render(
      <>
        <Spinner size="lg" label="Loading members" />
        <Skeleton width="8rem" height="1rem" rounded />
      </>,
    );
    expect(screen.getByRole("status", { name: "Loading members" })).toHaveClass("rds-spinner--lg");
    expect(container.querySelector(".rds-skeleton")).toHaveAttribute("aria-hidden", "true");
  });

  it("toggles Checkbox and associates hint text", async () => {
    const user = userEvent.setup();
    render(<Checkbox id="terms" label="Accept terms" hint="Required to continue" />);

    const checkbox = screen.getByRole("checkbox", { name: "Accept terms" });
    expect(checkbox).not.toBeChecked();
    expect(checkbox).toHaveAttribute("aria-describedby", "terms-hint");

    await user.click(checkbox);
    expect(checkbox).toBeChecked();
  });

  it("toggles Switch with aria-checked", async () => {
    const user = userEvent.setup();
    render(<SwitchHarness />);

    const control = screen.getByRole("switch", { name: "Enable alerts" });
    expect(control).toHaveAttribute("aria-checked", "false");

    await user.click(control);
    expect(control).toHaveAttribute("aria-checked", "true");
  });
});
