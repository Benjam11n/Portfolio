import Image from "next/image";
import type { RefObject } from "react";

import type { ProjectSummary } from "@/lib/types";
import { cn } from "@/lib/utils";

import { PROJECT_CARD_IMAGE_SIZES } from "./constants";
import { ProjectCardLogoOverlay } from "./project-card-logo-overlay";

interface ProjectCardPreviewProps {
  isPreviewVisible: boolean;
  mainTitle: string;
  previewVideoRef: RefObject<HTMLVideoElement | null>;
  project: ProjectSummary;
  shouldLoadPreview: boolean;
}

export const ProjectCardPreview = ({
  isPreviewVisible,
  mainTitle,
  previewVideoRef,
  project,
  shouldLoadPreview,
}: ProjectCardPreviewProps) => (
  <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-secondary">
    {project.hero_image && (
      <Image
        alt={project.title}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        fill
        sizes={PROJECT_CARD_IMAGE_SIZES}
        src={project.hero_image}
      />
    )}
    {shouldLoadPreview && project.preview_video && (
      <video
        aria-label={`${project.title} preview video`}
        className={cn(
          "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
          isPreviewVisible ? "opacity-100" : "opacity-0"
        )}
        loop
        muted
        playsInline
        poster={project.preview_poster ?? project.hero_image}
        preload="metadata"
        ref={previewVideoRef}
        src={project.preview_video}
      />
    )}
    <ProjectCardLogoOverlay mainTitle={mainTitle} project={project} />
  </div>
);
