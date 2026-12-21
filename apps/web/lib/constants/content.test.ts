import { existsSync } from "node:fs";
import { join } from "node:path";

import { workExperiences } from "./experience";
import { PROJECT_ICONS } from "./project-icons";
import { PROJECTS } from "./projects";

describe("portfolio content", () => {
  it("uses unique project slugs and experience IDs", () => {
    expect(new Set(PROJECTS.map((project) => project.id)).size).toBe(
      PROJECTS.length
    );
    expect(new Set(workExperiences.map((item) => item.id)).size).toBe(
      workExperiences.length
    );
  });

  it.each(PROJECTS)("validates project $id", (project) => {
    expect(project.id).toMatch(/^[\w-]+$/);
    for (const text of [
      project.title,
      project.description,
      project.location,
      project.logo,
      ...project.techStack,
      ...(project.features ?? []),
    ]) {
      expect(text.trim()).not.toBe("");
    }
    for (const name of project.techStack) {
      expect(
        existsSync(
          join(import.meta.dirname, "../../public", PROJECT_ICONS[name].src)
        )
      ).toBe(true);
    }
    for (const link of [project.href, project.github].filter(Boolean)) {
      expect(link).toMatch(/^https:\/\//);
    }
  });

  it.each(workExperiences)("validates experience $name", (item) => {
    for (const text of [item.name, item.pos, item.icon, ...item.points]) {
      expect(text.trim()).not.toBe("");
    }
    const end = item.endDate ?? item.startDate;
    expect(end.year * 12 + end.month).toBeGreaterThanOrEqual(
      item.startDate.year * 12 + item.startDate.month
    );
  });
});
