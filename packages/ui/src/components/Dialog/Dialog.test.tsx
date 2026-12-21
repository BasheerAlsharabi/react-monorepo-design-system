import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { Dialog, DialogFooter } from "./Dialog.js";

function DialogHarness({
  closeOnEscape = true,
  closeOnBackdropClick = true,
}: {
  closeOnEscape?: boolean;
  closeOnBackdropClick?: boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button type="button" onClick={() => setOpen(true)}>
        Open modal
      </button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title="Confirm action"
        description="This action updates your workspace preference."
        closeOnEscape={closeOnEscape}
        closeOnBackdropClick={closeOnBackdropClick}
      >
        <p>Are you sure you want to continue?</p>
        <DialogFooter>
          <button type="button" onClick={() => setOpen(false)}>
            Cancel
          </button>
        </DialogFooter>
      </Dialog>
    </div>
  );
}

describe("Dialog", () => {
  it("opens with accessible labels and closes via close button", async () => {
    const user = userEvent.setup();
    render(<DialogHarness />);

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Open modal" }));
    const dialog = screen.getByRole("dialog", { name: "Confirm action" });

    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(dialog).toHaveAccessibleDescription("This action updates your workspace preference.");

    await user.click(screen.getByRole("button", { name: "Close dialog" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("closes on Escape and backdrop click when enabled", async () => {
    const user = userEvent.setup();
    render(<DialogHarness />);

    await user.click(screen.getByRole("button", { name: "Open modal" }));
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Open modal" }));
    await user.click(screen.getByRole("dialog"));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("respects closeOnEscape=false", async () => {
    const user = userEvent.setup();
    render(<DialogHarness closeOnEscape={false} />);

    await user.click(screen.getByRole("button", { name: "Open modal" }));
    await user.keyboard("{Escape}");
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });
});
