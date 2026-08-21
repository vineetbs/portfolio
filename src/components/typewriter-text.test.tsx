import { render, screen } from "@testing-library/react";
import { act } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import TypewriterText from "./typewriter-text";

const FIRST_ROLE = "Software Development Engineer";
const SECOND_ROLE = "Full-Stack Developer";
const TYPE_DELAY = 100;
const DELETE_DELAY = 55;
const PAUSE_BEFORE_DELETE = 2800;

/**
 * Each tick re-renders the component, which schedules the next timeout, so the
 * timers have to be advanced one tick at a time with a flush in between.
 */
function tick(times = 1, delay = TYPE_DELAY) {
  for (let i = 0; i < times; i++) {
    act(() => {
      vi.advanceTimersByTime(delay);
    });
  }
}

function typedText() {
  // The trailing "|" is the blinking cursor, which is always rendered.
  return screen.getByText("|").parentElement!.textContent!.replace("|", "");
}

describe("TypewriterText", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("starts empty and renders a cursor", () => {
    render(<TypewriterText />);
    expect(typedText()).toBe("");
    expect(screen.getByText("|")).toBeInTheDocument();
  });

  it("types one character per tick", () => {
    render(<TypewriterText />);
    tick();
    expect(typedText()).toBe(FIRST_ROLE.slice(0, 1));
    tick(4);
    expect(typedText()).toBe(FIRST_ROLE.slice(0, 5));
  });

  it("types the full role and holds it before deleting", () => {
    render(<TypewriterText />);
    tick(FIRST_ROLE.length);
    expect(typedText()).toBe(FIRST_ROLE);

    // Still fully typed while paused.
    tick(1, PAUSE_BEFORE_DELETE - 1);
    expect(typedText()).toBe(FIRST_ROLE);
  });

  it("deletes characters after the pause and moves on to the next role", () => {
    render(<TypewriterText />);
    tick(FIRST_ROLE.length);
    tick(1, PAUSE_BEFORE_DELETE);

    tick(2, DELETE_DELAY);
    expect(FIRST_ROLE.startsWith(typedText())).toBe(true);
    expect(typedText().length).toBeLessThan(FIRST_ROLE.length);

    tick(FIRST_ROLE.length, DELETE_DELAY);
    expect(typedText()).toBe("");

    tick(3);
    expect(typedText()).toBe(SECOND_ROLE.slice(0, 3));
  });

  it("clears its pending timeout on unmount", () => {
    const clearTimeoutSpy = vi.spyOn(globalThis, "clearTimeout");
    const { unmount } = render(<TypewriterText />);
    unmount();
    expect(clearTimeoutSpy).toHaveBeenCalled();
  });
});
