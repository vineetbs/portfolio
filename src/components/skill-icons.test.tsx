import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DATA } from "@/data/resume";
import { SKILL_ICONS, SkillIcon } from "./skill-icons";

describe("SkillIcon", () => {
  it("renders an svg for a known skill", () => {
    const { container } = render(<SkillIcon name="TypeScript" />);
    expect(container.querySelector("svg")).toBeInTheDocument();
  });

  it("renders nothing for an unknown skill", () => {
    const { container } = render(<SkillIcon name="COBOL" />);
    expect(container).toBeEmptyDOMElement();
  });

  it("has an icon for every skill listed in the resume data", () => {
    const skills = DATA.skillCategories.flatMap((category) =>
      category.skills.map((skill) => skill.name)
    );
    const missing = skills.filter((name) => !SKILL_ICONS[name]);
    expect(missing).toEqual([]);
  });

  it("renders every registered icon as an svg", () => {
    for (const name of Object.keys(SKILL_ICONS)) {
      const { container, unmount } = render(<SkillIcon name={name} />);
      expect(container.querySelector("svg"), name).toBeInTheDocument();
      unmount();
    }
  });
});
