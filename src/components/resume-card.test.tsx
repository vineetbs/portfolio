import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ResumeCard } from "./resume-card";

const baseProps = {
  logoUrl: "/logo.png",
  altText: "Acme",
  title: "Acme Corp",
  period: "2023 - Present",
};

describe("ResumeCard", () => {
  it("renders title, period and avatar fallback initial", () => {
    render(<ResumeCard {...baseProps} />);
    expect(screen.getByText("Acme Corp")).toBeInTheDocument();
    expect(screen.getByText("2023 - Present")).toBeInTheDocument();
    expect(screen.getByText("A")).toBeInTheDocument();
  });

  it("renders the subtitle and badges when provided", () => {
    render(
      <ResumeCard
        {...baseProps}
        subtitle="Software Engineer"
        badges={["Internship", "Remote"]}
      />
    );
    expect(screen.getByText("Software Engineer")).toBeInTheDocument();
    expect(screen.getByText("Internship")).toBeInTheDocument();
    expect(screen.getByText("Remote")).toBeInTheDocument();
  });

  it("wraps the card in an external link when href is given", () => {
    render(<ResumeCard {...baseProps} href="https://acme.test" />);
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "https://acme.test");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("is not interactive without href, description or highlights", () => {
    render(<ResumeCard {...baseProps} />);
    expect(screen.queryByRole("link")).toBeNull();
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("exposes a button that toggles highlights on click", async () => {
    const user = userEvent.setup();
    render(
      <ResumeCard
        {...baseProps}
        highlights={["Shipped the thing", "Mentored the team"]}
      />
    );

    const toggle = screen.getByRole("button");
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByText("Shipped the thing")).toBeInTheDocument();

    await user.click(toggle);
    expect(screen.getByText("Mentored the team")).toBeInTheDocument();
  });

  it("toggles highlights with Enter and Space", async () => {
    const user = userEvent.setup();
    render(<ResumeCard {...baseProps} description="Some detail" />);

    const toggle = screen.getByRole("button");
    toggle.focus();
    await user.keyboard("{Enter}");
    await user.keyboard(" ");
    expect(screen.getByText("Some detail")).toBeInTheDocument();
  });

  it("prefers highlights over description when both are given", () => {
    render(
      <ResumeCard
        {...baseProps}
        description="Ignored description"
        highlights={["Used highlight"]}
      />
    );
    expect(screen.getByText("Used highlight")).toBeInTheDocument();
    expect(screen.queryByText("Ignored description")).toBeNull();
  });
});
