import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import BlurFade from "./blur-fade";

describe("BlurFade", () => {
  it("renders its children", () => {
    render(
      <BlurFade>
        <p>Wrapped content</p>
      </BlurFade>
    );
    expect(screen.getByText("Wrapped content")).toBeInTheDocument();
  });

  it("applies the className to the wrapper", () => {
    const { container } = render(
      <BlurFade className="mt-4">
        <span>x</span>
      </BlurFade>
    );
    expect(container.firstElementChild).toHaveClass("mt-4");
  });

  it("renders ungated content without waiting for the viewport", () => {
    const { container } = render(
      <BlurFade>
        <span>Always rendered</span>
      </BlurFade>
    );
    expect(screen.getByText("Always rendered")).toBeInTheDocument();
    expect(container.firstElementChild).toBeInTheDocument();
  });

  it("renders gated content once the element is in view", () => {
    render(
      <BlurFade inView delay={0.1} yOffset={12} blur="12px">
        <span>Gated content</span>
      </BlurFade>
    );
    expect(screen.getByText("Gated content")).toBeInTheDocument();
  });

  it("accepts custom variants", () => {
    render(
      <BlurFade variant={{ hidden: { y: 30 }, visible: { y: 0 } }}>
        <span>Custom variant</span>
      </BlurFade>
    );
    expect(screen.getByText("Custom variant")).toBeInTheDocument();
  });
});
