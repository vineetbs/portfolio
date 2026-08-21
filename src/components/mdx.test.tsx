import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { globalComponents } from "./mdx";

const { a: CustomLink, Table, Image: RoundedImage, h2: H2, h3: H3 } =
  globalComponents;

describe("mdx globalComponents", () => {
  it("renders a table with headers and rows", () => {
    render(
      <Table
        data={{
          headers: ["Name", "Role"],
          rows: [
            ["Ada", "Engineer"],
            ["Alan", "Researcher"],
          ],
        }}
      />
    );
    expect(screen.getAllByRole("columnheader")).toHaveLength(2);
    expect(screen.getAllByRole("row")).toHaveLength(3);
    expect(screen.getByText("Researcher")).toBeInTheDocument();
  });

  it("renders internal links without a target", () => {
    render(<CustomLink href="/about">About</CustomLink>);
    const link = screen.getByRole("link", { name: "About" });
    expect(link).toHaveAttribute("href", "/about");
    expect(link).not.toHaveAttribute("target");
  });

  it("renders hash links as plain anchors", () => {
    render(<CustomLink href="#skills">Skills</CustomLink>);
    const link = screen.getByRole("link", { name: "Skills" });
    expect(link).toHaveAttribute("href", "#skills");
    expect(link).not.toHaveAttribute("target");
  });

  it("opens external links safely in a new tab", () => {
    render(<CustomLink href="https://example.com">Example</CustomLink>);
    const link = screen.getByRole("link", { name: "Example" });
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("renders images with rounded corners and alt text", () => {
    render(<RoundedImage src="/shot.png" alt="A screenshot" width={10} height={10} />);
    const img = screen.getByAltText("A screenshot");
    expect(img).toHaveClass("rounded-lg");
  });

  it("slugifies heading text into an anchor id", () => {
    render(<H2>Hello World &amp; Friends</H2>);
    const heading = screen.getByRole("heading", { level: 2 });
    expect(heading).toHaveAttribute("id", "hello-world-and-friends");
    expect(heading.querySelector("a.anchor")).toHaveAttribute(
      "href",
      "#hello-world-and-friends"
    );
  });

  it("collapses punctuation and repeated dashes in slugs", () => {
    render(<H3>Next.js -- App Router!</H3>);
    expect(screen.getByRole("heading", { level: 3 })).toHaveAttribute(
      "id",
      "nextjs-app-router"
    );
  });

  it("exposes a component for every heading level", () => {
    for (const level of [1, 2, 3, 4, 5, 6] as const) {
      const Heading = globalComponents[`h${level}`];
      expect(Heading.displayName).toBe(`Heading${level}`);
    }
  });
});
