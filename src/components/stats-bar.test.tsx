import { render, screen } from "@testing-library/react";
import { act } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import StatsBar from "./stats-bar";

const COUNT_UP_DURATION = 1500;

function advance(ms: number) {
  act(() => {
    vi.advanceTimersByTime(ms);
  });
}

describe("StatsBar", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders a tile with a label for every stat", () => {
    render(<StatsBar />);
    for (const label of [
      "Projects Shipped",
      "Technologies",
      "Year Experience",
      "Lines of Code",
    ]) {
      expect(screen.getByText(label)).toBeInTheDocument();
    }
  });

  it("starts each counter at zero", () => {
    render(<StatsBar />);
    expect(screen.getAllByText("0+")).toHaveLength(3);
    expect(screen.getByText("0k+")).toBeInTheDocument();
  });

  it("counts up to the target value with its suffix", () => {
    render(<StatsBar />);
    advance(COUNT_UP_DURATION);
    expect(screen.getByText("3+")).toBeInTheDocument();
    expect(screen.getByText("8+")).toBeInTheDocument();
    expect(screen.getByText("1+")).toBeInTheDocument();
    expect(screen.getByText("10k+")).toBeInTheDocument();
  });

  it("never overshoots the target after the animation window", () => {
    render(<StatsBar />);
    advance(COUNT_UP_DURATION * 4);
    expect(screen.getByText("3+")).toBeInTheDocument();
    expect(screen.getByText("10k+")).toBeInTheDocument();
  });
});
