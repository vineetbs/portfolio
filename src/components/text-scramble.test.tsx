import { render, screen } from "@testing-library/react";
import { act } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import TextScramble from "./text-scramble";

const DURATION = 900;

function advance(ms: number) {
  act(() => {
    vi.advanceTimersByTime(ms);
  });
}

describe("TextScramble", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders an h2 by default", () => {
    render(<TextScramble text="About" />);
    expect(
      screen.getByRole("heading", { level: 2, name: "About" })
    ).toBeInTheDocument();
  });

  it("honours the `as` tag and className", () => {
    const { container } = render(
      <TextScramble text="About" as="span" className="inline" />
    );
    const el = container.firstElementChild!;
    expect(el.tagName).toBe("SPAN");
    expect(el).toHaveClass("inline");
  });

  it("settles on the final text once the scramble finishes", () => {
    render(<TextScramble text="Experience" />);
    advance(DURATION);
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      "Experience"
    );
  });

  it("keeps the text length stable and preserves spaces while scrambling", () => {
    render(<TextScramble text="Recent Work" />);
    advance(DURATION / 10);
    const text = screen.getByRole("heading", { level: 2 }).textContent!;
    expect(text).toHaveLength("Recent Work".length);
    expect(text[6]).toBe(" ");
  });

  it("only animates once, even when the in-view observer fires again", () => {
    const { rerender } = render(<TextScramble text="Skills" />);
    advance(DURATION);
    rerender(<TextScramble text="Skills" />);
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      "Skills"
    );
  });
});
