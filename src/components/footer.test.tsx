import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DATA } from "@/data/resume";
import Footer from "./footer";

describe("Footer", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2025-03-01T00:00:00Z"));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("shows the current year alongside the name", () => {
    render(<Footer />);
    expect(screen.getByText(`© 2025 ${DATA.name}`)).toBeInTheDocument();
  });

  it("renders an accessible external link for every social profile", () => {
    render(<Footer />);
    const socials = Object.values(DATA.contact.social);
    expect(screen.getAllByRole("link")).toHaveLength(socials.length);

    for (const social of socials) {
      const link = screen.getByLabelText(social.name);
      expect(link).toHaveAttribute("href", social.url);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
  });
});
