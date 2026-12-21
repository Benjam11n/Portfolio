import { ProjectCard } from "@/components/features/projects/project-card";
import { ProjectsReveal } from "@/components/sections/projects-reveal";
import { SectionCard } from "@/components/shared/section-card";
import { PROJECTS } from "@/lib/constants/projects";

const cards = PROJECTS.map((project) => ({
  id: project.id,
  title: project.title,
  hero_image: project.hero_image,
  logo: project.logo,
  logoStyle: project.logoStyle,
  preview_video: project.preview_video,
  preview_poster: project.preview_poster,
  techStack: project.techStack,
}));

export const Projects = () => (
  <SectionCard id="projects" title="Projects">
    <ProjectsReveal>
      {cards.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </ProjectsReveal>
  </SectionCard>
);
