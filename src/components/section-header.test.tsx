import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import SectionHeader from "./section-header";

describe("SectionHeader", () => {
  it("renders the number with a trailing dot and the title", () => {
    render(<SectionHeader number="03" title="Projects" />);
    expect(screen.getByText("03.")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      "03.Projects"
    );
  });

  it("omits the subtitle when not provided", () => {
    const { container } = render(<SectionHeader number="01" title="About" />);
    expect(container.querySelector("p")).toBeNull();
  });

  it("renders the subtitle when provided", () => {
    render(
      <SectionHeader number="07" title="Contact" subtitle="Say hello" />
    );
    expect(screen.getByText("Say hello")).toBeInTheDocument();
  });

  it("merges the wrapper and title class names", () => {
    const { container } = render(
      <SectionHeader
        number="02"
        title="Work"
        className="mb-4"
        titleClassName="text-2xl"
      />
    );
    expect(container.firstElementChild).toHaveClass("space-y-1", "mb-4");
    expect(screen.getByRole("heading", { level: 2 })).toHaveClass("text-2xl");
  });
});
