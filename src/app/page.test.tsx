import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { DATA } from "@/data/resume";
import Page from "./page";

vi.mock("@emailjs/browser", () => ({ default: { sendForm: vi.fn() } }));

describe("Page", () => {
  it("renders every section anchor the sidebar links to", () => {
    const { container } = render(<Page />);
    for (const id of [
      "hero",
      "about",
      "now",
      "work",
      "education",
      "skills",
      "projects",
      "contact",
    ]) {
      expect(container.querySelector(`#${id}`), id).toBeInTheDocument();
    }
  });

  it("renders the hero greeting with the first name", () => {
    render(<Page />);
    const firstName = DATA.name.split(" ")[0];
    expect(screen.getByText(`Hey, I'm ${firstName}.`)).toBeInTheDocument();
  });

  it("renders the numbered section headers in order", () => {
    render(<Page />);
    for (const number of ["01.", "02.", "03.", "04.", "05.", "06.", "07."]) {
      expect(screen.getByText(number)).toBeInTheDocument();
    }
  });

  it("renders a card for every work and education entry", () => {
    render(<Page />);
    for (const job of DATA.work) {
      expect(screen.getByText(job.company)).toBeInTheDocument();
    }
    for (const school of DATA.education) {
      expect(screen.getByText(school.school)).toBeInTheDocument();
    }
  });

  it("renders a card for every project", () => {
    render(<Page />);
    for (const project of DATA.projects) {
      expect(screen.getByText(project.title)).toBeInTheDocument();
    }
  });

  it("links the hero call-to-action buttons to the projects and contact sections", () => {
    render(<Page />);
    expect(screen.getByRole("link", { name: /View Projects/ })).toHaveAttribute(
      "href",
      "#projects"
    );
    expect(screen.getByRole("link", { name: /Get in Touch/ })).toHaveAttribute(
      "href",
      "#contact"
    );
  });

  it("exposes the contact email as a mailto link", () => {
    render(<Page />);
    expect(
      screen.getAllByRole("link", { name: DATA.contact.email })[0]
    ).toHaveAttribute("href", `mailto:${DATA.contact.email}`);
  });
});
