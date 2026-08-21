import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HackathonCard } from "./hackathon-card";

const baseProps = {
  title: "Hack the North",
  description: "Built a realtime collaboration tool.",
  dates: "September 2024",
  location: "Waterloo, Canada",
};

describe("HackathonCard", () => {
  it("renders title, dates, location and description", () => {
    render(<HackathonCard {...baseProps} />);
    expect(
      screen.getByRole("heading", { level: 2, name: baseProps.title })
    ).toBeInTheDocument();
    expect(screen.getByText(baseProps.dates)).toBeInTheDocument();
    expect(screen.getByText(baseProps.location)).toBeInTheDocument();
    expect(screen.getByText(baseProps.description)).toBeInTheDocument();
  });

  it("falls back to the first letter of the title when there is no image", () => {
    render(<HackathonCard {...baseProps} />);
    expect(screen.getByText("H")).toBeInTheDocument();
  });

  it("omits optional fields that are empty", () => {
    const { container } = render(
      <HackathonCard title="Solo hack" description="" dates="" location="" />
    );
    expect(container.querySelector("time")).toBeNull();
    expect(container.querySelector("p")).toBeNull();
  });

  it("renders a link per provided link", () => {
    render(
      <HackathonCard
        {...baseProps}
        links={[
          { title: "Source", href: "https://github.com/example", icon: null },
          { title: "Devpost", href: "https://devpost.com/example", icon: null },
        ]}
      />
    );
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(2);
    expect(links[0]).toHaveAttribute("href", "https://github.com/example");
    expect(screen.getByText("Devpost")).toBeInTheDocument();
  });

  it("renders no links section for an empty links array", () => {
    render(<HackathonCard {...baseProps} links={[]} />);
    expect(screen.queryAllByRole("link")).toHaveLength(0);
  });
});
