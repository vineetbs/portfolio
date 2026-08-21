import { describe, expect, it } from "vitest";
import { DATA } from "./resume";

describe("resume DATA", () => {
  it("exposes the core identity fields", () => {
    expect(DATA.name).toBeTruthy();
    expect(DATA.initials).toHaveLength(2);
    expect(DATA.url).toMatch(/^https:\/\//);
    expect(DATA.description.length).toBeGreaterThan(0);
  });

  it("uses unique, non-empty skill names across categories", () => {
    const names = DATA.skillCategories.flatMap((category) =>
      category.skills.map((skill) => skill.name)
    );
    expect(names.every((name) => name.trim().length > 0)).toBe(true);
    expect(new Set(names).size).toBe(names.length);
  });

  it("gives every skill a colour", () => {
    for (const category of DATA.skillCategories) {
      expect(category.title.trim().length).toBeGreaterThan(0);
      for (const skill of category.skills) {
        expect(skill.color, skill.name).toMatch(/^rgba?\(/);
      }
    }
  });

  it("uses valid urls for every social profile", () => {
    for (const [key, social] of Object.entries(DATA.contact.social)) {
      expect(social.name, key).toBeTruthy();
      expect(social.url, key).toMatch(/^(https:\/\/|mailto:)/);
      expect(typeof social.icon, key).toBe("function");
    }
  });

  it("keeps the contact email consistent with the mailto link", () => {
    expect(DATA.contact.social.email.url).toBe(`mailto:${DATA.contact.email}`);
  });

  it("describes every work entry with a title, period and highlights", () => {
    for (const job of DATA.work) {
      expect(job.company).toBeTruthy();
      expect(job.title).toBeTruthy();
      expect(job.start).toBeTruthy();
      expect(job.end).toBeTruthy();
      expect(job.highlights.length).toBeGreaterThan(0);
      expect(job.highlights.every((h) => h.trim().length > 0)).toBe(true);
    }
  });

  it("describes every education entry with a school and period", () => {
    for (const school of DATA.education) {
      expect(school.school).toBeTruthy();
      expect(school.degree).toBeTruthy();
      expect(Number(school.start)).toBeLessThanOrEqual(Number(school.end));
    }
  });

  it("describes every project with technologies and reachable links", () => {
    for (const project of DATA.projects) {
      expect(project.title).toBeTruthy();
      expect(project.description.length).toBeGreaterThan(0);
      expect(project.technologies.length).toBeGreaterThan(0);
      expect(project.links.length).toBeGreaterThan(0);
      for (const link of project.links) {
        expect(link.type, project.title).toBeTruthy();
        expect(link.href, project.title).toMatch(/^https:\/\//);
      }
      expect(project.href).toMatch(/^https:\/\//);
    }
  });

  it("points every navbar entry at a route with an icon and label", () => {
    for (const item of DATA.navbar) {
      expect(item.href.startsWith("/")).toBe(true);
      expect(item.label).toBeTruthy();
      expect(item.icon).toBeDefined();
    }
  });
});
