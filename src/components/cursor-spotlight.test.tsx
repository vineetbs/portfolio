import { fireEvent, render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import CursorSpotlight from "./cursor-spotlight";

describe("CursorSpotlight", () => {
  it("renders a decorative element hidden from assistive tech", () => {
    const { container } = render(<CursorSpotlight />);
    const el = container.firstElementChild!;
    expect(el).toHaveClass("cursor-spotlight");
    expect(el).toHaveAttribute("aria-hidden");
  });

  it("follows the cursor position", () => {
    const { container } = render(<CursorSpotlight />);
    const el = container.firstElementChild as HTMLElement;

    fireEvent.mouseMove(window, { clientX: 120, clientY: 240 });
    expect(el.style.background).toContain("400px circle at 120px 240px");
  });

  it("clears the gradient when the cursor leaves the window", () => {
    const { container } = render(<CursorSpotlight />);
    const el = container.firstElementChild as HTMLElement;

    fireEvent.mouseMove(window, { clientX: 10, clientY: 10 });
    fireEvent.mouseLeave(window);
    expect(el.style.background).toBe("transparent");
  });

  it("removes its window listeners on unmount", () => {
    const removeEventListener = vi.spyOn(window, "removeEventListener");
    const { unmount } = render(<CursorSpotlight />);
    unmount();
    expect(removeEventListener).toHaveBeenCalledWith(
      "mousemove",
      expect.any(Function)
    );
    expect(removeEventListener).toHaveBeenCalledWith(
      "mouseleave",
      expect.any(Function)
    );
    removeEventListener.mockRestore();
  });
});
