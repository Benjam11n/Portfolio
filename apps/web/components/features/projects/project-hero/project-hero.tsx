import { ProjectHeroBackLink } from "@/components/features/projects/project-hero/project-hero-back-link";
import { ProjectHeroHeader } from "@/components/features/projects/project-hero/project-hero-header";
import { ProjectHeroReveal } from "@/components/features/projects/project-hero/project-hero-reveal";
import { ProjectHeroVisual } from "@/components/features/projects/project-hero/project-hero-visual";
import type { Project } from "@/lib/types";
import { getPrimaryProjectTitle } from "@/lib/utils/project-title";

interface ProjectHeroProps {
  project: Project;
}

export const ProjectHero = ({ project }: ProjectHeroProps) => {
  const title = getPrimaryProjectTitle(project.title);

  return (
    <ProjectHeroReveal>
      <ProjectHeroBackLink />
      <ProjectHeroHeader project={project} title={title} />
      <ProjectHeroVisual project={project} />
    </ProjectHeroReveal>
  );
};
