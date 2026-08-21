import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ModeToggle } from "./mode-toggle";

const setTheme = vi.fn();
let theme = "light";

vi.mock("next-themes", () => ({
  useTheme: () => ({ theme, setTheme }),
}));

describe("ModeToggle", () => {
  beforeEach(() => {
    setTheme.mockClear();
    theme = "light";
  });

  it("switches to dark when the current theme is light", async () => {
    const user = userEvent.setup();
    render(<ModeToggle />);
    await user.click(screen.getByRole("button"));
    expect(setTheme).toHaveBeenCalledWith("dark");
  });

  it("switches to light when the current theme is dark", async () => {
    theme = "dark";
    const user = userEvent.setup();
    render(<ModeToggle />);
    await user.click(screen.getByRole("button"));
    expect(setTheme).toHaveBeenCalledWith("light");
  });

  it("renders both the sun and moon icons for CSS-driven swapping", () => {
    const { container } = render(<ModeToggle />);
    expect(container.querySelectorAll("svg")).toHaveLength(2);
  });
});
