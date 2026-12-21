import { ProjectFeatureList } from "@/components/features/projects/project-overview/project-feature-list";
import { ProjectTechList } from "@/components/features/projects/project-tech-list";
import { LightweightMarkdown } from "@/components/shared/lightweight-markdown";
import type { Project } from "@/lib/types/index";

import { ProjectOverviewReveal } from "./project-overview-reveal";

interface ProjectOverviewProps {
  project: Project;
}

export const ProjectOverview = ({ project }: ProjectOverviewProps) => (
  <ProjectOverviewReveal>
    <div className="space-y-4">
      <div className="overview-text max-w-2xl text-lg text-muted-foreground leading-relaxed">
        <LightweightMarkdown>{project.subdesc || ""}</LightweightMarkdown>
      </div>
    </div>

    <ProjectFeatureList features={project.features ?? []} />
    {project.techStack.length > 0 && (
      <div className="space-y-3">
        <h3 className="font-bold font-mono text-muted-foreground text-xs uppercase tracking-widest">
          Built With
        </h3>
        <ProjectTechList technologies={project.techStack} showNames />
      </div>
    )}
  </ProjectOverviewReveal>
);
