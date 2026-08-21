import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { DATA } from "@/data/resume";
import Navbar from "./navbar";

vi.mock("next-themes", () => ({
  useTheme: () => ({ theme: "light", setTheme: vi.fn() }),
}));

describe("Navbar", () => {
  it("renders a link for every navbar entry", () => {
    render(<Navbar />);
    for (const item of DATA.navbar) {
      expect(screen.getByLabelText(item.label)).toHaveAttribute(
        "href",
        item.href
      );
    }
  });

  it("renders only the socials flagged for the navbar, as external links", () => {
    render(<Navbar />);
    const navbarSocials = Object.values(DATA.contact.social).filter(
      (social) => social.navbar
    );

    for (const social of navbarSocials) {
      const link = screen.getByLabelText(social.name);
      expect(link).toHaveAttribute("href", social.url);
      expect(link).toHaveAttribute("target", "_blank");
    }

    expect(screen.getAllByRole("link")).toHaveLength(
      DATA.navbar.length + navbarSocials.length
    );
  });

  it("includes the theme toggle", () => {
    render(<Navbar />);
    expect(screen.getByRole("button")).toBeInTheDocument();
  });
});
