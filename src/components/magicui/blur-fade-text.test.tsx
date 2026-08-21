import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import BlurFadeText from "./blur-fade-text";

describe("BlurFadeText", () => {
  it("renders the text as a single span by default", () => {
    const { container } = render(<BlurFadeText text="Hello world" />);
    expect(screen.getByText("Hello world")).toBeInTheDocument();
    expect(container.querySelectorAll("span")).toHaveLength(1);
  });

  it("renders one span per character when animating by character", () => {
    const { container } = render(
      <BlurFadeText text="Hi there" animateByCharacter />
    );
    expect(container.querySelectorAll("span")).toHaveLength("Hi there".length);
  });

  it("gives whitespace characters a fixed width", () => {
    const { container } = render(<BlurFadeText text="a b" animateByCharacter />);
    const spans = Array.from(container.querySelectorAll("span"));
    expect(spans[1].style.width).toBe("0.2em");
    expect(spans[0].style.width).toBe("auto");
  });

  it("applies the className to the animated span", () => {
    render(<BlurFadeText text="Vineet" className="text-3xl" />);
    expect(screen.getByText("Vineet")).toHaveClass("inline-block", "text-3xl");
  });

  it("accepts a custom variant without breaking rendering", () => {
    render(
      <BlurFadeText
        text="Custom"
        variant={{ hidden: { y: 20 }, visible: { y: 0 } }}
      />
    );
    expect(screen.getByText("Custom")).toBeInTheDocument();
  });
});
