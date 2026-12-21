import { render, screen } from "@testing-library/react";

import type { Project } from "@/lib/types";

import { ProjectOverview } from "./project-overview";

const mockProject: Project = {
  description: "Desc",
  features: ["Feature **1**", "Feature 2"],
  id: "test-project",
  location: "Web",
  logo: "/logo.png",
  subdesc: "A **detailed** overview of the project.",
  techStack: ["React", "TypeScript"],
  title: "Test Project",
  year: 2024,
};

describe(ProjectOverview, () => {
  it("renders the markdown overview copy", () => {
    render(<ProjectOverview project={mockProject} />);

    expect(screen.getByText("detailed").tagName).toBe("STRONG");
    expect(screen.getByText(/overview of the project/i)).toBeInTheDocument();
  });

  it("renders all feature cards when the feature count is odd", () => {
    render(
      <ProjectOverview
        project={{
          ...mockProject,
          features: ["Feature 1", "Feature 2", "Feature 3"],
        }}
      />
    );

    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(screen.getByText("Feature 1")).toBeInTheDocument();
    expect(screen.getByText("Feature 2")).toBeInTheDocument();
    expect(screen.getByText("Feature 3")).toBeInTheDocument();
  });

  it("renders the technologies used by the project", () => {
    render(<ProjectOverview project={mockProject} />);
    expect(screen.getByText("Built With")).toBeInTheDocument();
    expect(screen.getByText("React")).toBeInTheDocument();
    expect(screen.getByText("TypeScript")).toBeInTheDocument();
  });

  it("hides Built With when the project has no technologies", () => {
    render(<ProjectOverview project={{ ...mockProject, techStack: [] }} />);
    expect(screen.queryByText("Built With")).not.toBeInTheDocument();
  });

  it("hides the features section when there are no project features", () => {
    render(
      <ProjectOverview
        project={{
          ...mockProject,
          features: [],
        }}
      />
    );

    expect(screen.queryByText("Key Features")).not.toBeInTheDocument();
  });
});
