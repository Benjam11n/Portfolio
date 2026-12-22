"use client";

import { BorderedImage } from "@/components/shared/bordered-image";
import { Magnetic } from "@/components/shared/effects/magnetic";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { PROJECT_ICONS } from "@/lib/constants/project-icons";
import type { Project } from "@/lib/types";

interface ProjectTechListProps {
  technologies: Project["techStack"];
  showNames?: boolean;
}

export const ProjectTechList = ({
  technologies,
  showNames = false,
}: ProjectTechListProps) => {
  if (!technologies.length) return null;

  return (
    <div
      className={
        showNames
          ? "flex flex-wrap gap-3"
          : "mt-1 flex flex-wrap justify-center gap-2"
      }
    >
      {technologies.map((name) => {
        const icon = (
          <BorderedImage
            {...PROJECT_ICONS[name]}
            alt={showNames ? "" : name}
            containerClassName="size-10 shrink-0"
            height={20}
            imageClassName="object-contain p-[6px]"
            width={20}
          />
        );
        if (showNames) {
          return (
            <div
              key={name}
              className="tech-item flex items-center gap-2 rounded-xl bg-muted py-1 pr-3 pl-1 text-sm font-medium"
            >
              {icon}
              {name}
            </div>
          );
        }
        return (
          <Magnetic key={name}>
            <Tooltip>
              <TooltipTrigger asChild>
                <div>{icon}</div>
              </TooltipTrigger>
              <TooltipContent>{name}</TooltipContent>
            </Tooltip>
          </Magnetic>
        );
      })}
    </div>
  );
};
