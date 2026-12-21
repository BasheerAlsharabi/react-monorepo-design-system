import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useControllableState, useDisclosure, useMediaQuery } from "./index.js";

describe("@rds/hooks", () => {
  it("supports uncontrolled and controlled modes in useControllableState", () => {
    const onChange = vi.fn();
    const { result } = renderHook(() => useControllableState({ defaultValue: "a", onChange }));

    expect(result.current[0]).toBe("a");
    act(() => result.current[1]("b"));
    expect(result.current[0]).toBe("b");
    expect(onChange).toHaveBeenCalledWith("b");

    const controlledChange = vi.fn();
    const controlled = renderHook(() =>
      useControllableState({ value: "fixed", defaultValue: "a", onChange: controlledChange }),
    );
    act(() => controlled.result.current[1]("next"));
    expect(controlled.result.current[0]).toBe("fixed");
    expect(controlledChange).toHaveBeenCalledWith("next");
  });

  it("opens, closes, and toggles state in useDisclosure", () => {
    const { result } = renderHook(() => useDisclosure());

    expect(result.current.isOpen).toBe(false);
    act(() => result.current.open());
    expect(result.current.isOpen).toBe(true);
    act(() => result.current.toggle());
    expect(result.current.isOpen).toBe(false);
    act(() => result.current.setIsOpen(true));
    expect(result.current.isOpen).toBe(true);
    act(() => result.current.close());
    expect(result.current.isOpen).toBe(false);
  });

  it("subscribes to matchMedia changes and cleans up in useMediaQuery", () => {
    let listener: ((event: MediaQueryListEvent) => void) | undefined;
    const addEventListener = vi.fn((_event, cb) => {
      listener = cb;
    });
    const removeEventListener = vi.fn();

    vi.stubGlobal("matchMedia", () => ({
      matches: false,
      addEventListener,
      removeEventListener,
    }));

    try {
      const { result, unmount } = renderHook(() => useMediaQuery("(min-width: 768px)"));
      expect(result.current).toBe(false);

      act(() => {
        listener?.({ matches: true } as MediaQueryListEvent);
      });
      expect(result.current).toBe(true);

      unmount();
      expect(removeEventListener).toHaveBeenCalledWith("change", expect.any(Function));
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
