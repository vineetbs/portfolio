import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Icons } from "./icons";

describe("Icons", () => {
  it("renders every icon as an svg with the default size class", () => {
    for (const [name, Icon] of Object.entries(Icons)) {
      const { container, unmount } = render(<Icon />);
      const svg = container.querySelector("svg");
      expect(svg, name).toBeInTheDocument();
      expect(svg, name).toHaveClass("size-4", "shrink-0");
      unmount();
    }
  });

  it("merges a custom className over the default size", () => {
    const { container } = render(<Icons.github className="size-8" />);
    const svg = container.querySelector("svg")!;
    expect(svg).toHaveClass("size-8", "shrink-0");
    expect(svg).not.toHaveClass("size-4");
  });

  it("forwards arbitrary svg props", () => {
    const { container } = render(
      <Icons.linkedin aria-label="LinkedIn logo" role="img" />
    );
    expect(container.querySelector("svg")).toHaveAttribute(
      "aria-label",
      "LinkedIn logo"
    );
  });
});
