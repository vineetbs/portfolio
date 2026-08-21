import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { DATA } from "@/data/resume";
import SkillsGrid from "./skills-grid";

function badgeFor(name: string) {
  const label = Array.from(
    document.querySelectorAll(".skill-badge > span.truncate")
  ).find((el) => el.textContent === name);
  if (!label) throw new Error(`No skill badge found for "${name}"`);
  return label.closest(".skill-badge") as HTMLElement;
}

describe("SkillsGrid", () => {
  afterEach(() => {
    document.documentElement.classList.remove("dark");
  });

  it("renders every category title and skill from the resume data", () => {
    const { container } = render(<SkillsGrid />);

    for (const category of DATA.skillCategories) {
      expect(screen.getByRole("heading", { level: 3, name: category.title }))
        .toBeInTheDocument();
    }

    const rendered = Array.from(
      container.querySelectorAll(".skill-badge > span.truncate")
    ).map((el) => el.textContent);
    expect(rendered).toEqual(
      DATA.skillCategories.flatMap((category) =>
        category.skills.map((skill) => skill.name)
      )
    );
  });

  it("applies the light theme glow on hover", () => {
    render(<SkillsGrid />);
    const badge = badgeFor("TypeScript");

    fireEvent.mouseEnter(badge);
    expect(badge.style.borderColor).toBe("rgb(49, 120, 198)");
    expect(badge.style.boxShadow).toContain("#3178c640");
  });

  it("applies the dark theme glow when the dark class is set", () => {
    document.documentElement.classList.add("dark");
    render(<SkillsGrid />);
    const badge = badgeFor("TypeScript");

    fireEvent.mouseEnter(badge);
    expect(badge.style.borderColor).toBe("rgb(56, 189, 248)");
    expect(badge.style.boxShadow).toContain("#38bdf855");
  });

  it("clears the inline glow styles on mouse leave", () => {
    render(<SkillsGrid />);
    const badge = badgeFor("Docker");

    fireEvent.mouseEnter(badge);
    expect(badge.style.boxShadow).not.toBe("");

    fireEvent.mouseLeave(badge);
    expect(badge.style.boxShadow).toBe("");
    expect(badge.style.borderColor).toBe("");
  });
});
