import { BorderedImage } from "@/components/shared/bordered-image";
import type { ProjectSummary } from "@/lib/types";

interface ProjectCardLogoOverlayProps {
  mainTitle: string;
  project: ProjectSummary;
}

export const ProjectCardLogoOverlay = ({
  mainTitle,
  project,
}: ProjectCardLogoOverlayProps) => (
  <div className="absolute inset-0 flex items-center justify-center bg-black/5 transition-colors group-hover:bg-black/20">
    <div className="flex items-center gap-2 rounded-xl bg-black/10 px-3 py-1.5 backdrop-blur-md transition-transform duration-500 group-hover:scale-110">
      {project.logo && (
        <BorderedImage
          alt={`${project.title} logo`}
          backgroundColor={project.logoStyle?.backgroundColor}
          colorDark={project.logoStyle?.colorDark}
          colorLight={project.logoStyle?.colorLight}
          containerClassName="h-7 w-7 shrink-0 rounded-lg border-2"
          height={32}
          imageClassName="p-1 object-contain"
          src={project.logo}
          style={{ transform: "scale(1.5)" }}
          width={32}
        />
      )}
      <span className="font-bold text-base text-white tracking-tight drop-shadow-md">
        {mainTitle}
      </span>
    </div>
  </div>
);
