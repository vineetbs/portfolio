import { render, screen } from "@testing-library/react";
import { fireEvent } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProjectCard } from "./project-card";

const baseProps = {
  title: "RecPro",
  description: "A **video** sharing platform.",
  dates: "2025",
  tags: ["Next.js", "Prisma"],
};

describe("ProjectCard", () => {
  it("renders the title, dates and markdown description", () => {
    render(<ProjectCard {...baseProps} />);
    expect(screen.getByText("RecPro")).toBeInTheDocument();
    expect(screen.getByText("2025")).toBeInTheDocument();
    expect(screen.getByText("video").tagName).toBe("STRONG");
  });

  it("renders a badge per tag", () => {
    render(<ProjectCard {...baseProps} />);
    expect(screen.getByText("Next.js")).toBeInTheDocument();
    expect(screen.getByText("Prisma")).toBeInTheDocument();
  });

  it("renders no tag badges for an empty tag list", () => {
    render(<ProjectCard {...baseProps} tags={[]} />);
    expect(screen.queryByText("Next.js")).toBeNull();
  });

  it("links the media area to href, falling back to '#'", () => {
    const { unmount } = render(<ProjectCard {...baseProps} />);
    expect(screen.getAllByRole("link")[0]).toHaveAttribute("href", "#");
    unmount();

    render(<ProjectCard {...baseProps} href="https://recpro.test" />);
    expect(screen.getAllByRole("link")[0]).toHaveAttribute(
      "href",
      "https://recpro.test"
    );
  });

  it("prefers a video over an image when both are provided", () => {
    const { container } = render(
      <ProjectCard {...baseProps} image="/shot.png" video="/clip.mp4" />
    );
    expect(container.querySelector("video")).toHaveAttribute("src", "/clip.mp4");
    expect(container.querySelector("img")).toBeNull();
  });

  it("renders an image with the title as alt text when there is no video", () => {
    render(<ProjectCard {...baseProps} image="/shot.png" />);
    expect(screen.getByAltText("RecPro")).toBeInTheDocument();
  });

  it("renders a badge link per project link", () => {
    render(
      <ProjectCard
        {...baseProps}
        links={[
          { type: "Website", href: "https://recpro.test", icon: null },
          {
            type: "Source",
            href: "https://github.com/example/recpro",
            icon: null,
          },
        ]}
      />
    );
    expect(screen.getByText("Website")).toBeInTheDocument();
    const source = screen.getByText("Source").closest("a");
    expect(source).toHaveAttribute("href", "https://github.com/example/recpro");
    expect(source).toHaveAttribute("target", "_blank");
  });

  it("strips the protocol and host decorations from the print-only link", () => {
    render(<ProjectCard {...baseProps} link="https://www.recpro.test/" />);
    expect(screen.getByText("recpro.test")).toBeInTheDocument();
  });

  it("survives pointer interaction used for the tilt effect", () => {
    const { container } = render(<ProjectCard {...baseProps} />);
    const card = container.firstElementChild as HTMLElement;
    fireEvent.mouseMove(card, { clientX: 40, clientY: 20 });
    fireEvent.mouseLeave(card);
    expect(screen.getByText("RecPro")).toBeInTheDocument();
  });

  it("applies the featured and custom class names to the wrapper", () => {
    const { container } = render(
      <ProjectCard {...baseProps} className="col-span-2" featured />
    );
    expect(container.firstElementChild).toHaveClass("relative", "col-span-2");
  });
});
