import { LightweightMarkdown } from "@/components/shared/lightweight-markdown";
import type { Experience } from "@/lib/types";
import { cn } from "@/lib/utils";

interface ExperiencePointsProps {
  contentId: string;
  isOpen: boolean;
  reduceMotion: boolean;
  item: Experience;
}

export const ExperiencePoints = ({
  contentId,
  isOpen,
  reduceMotion,
  item,
}: ExperiencePointsProps) => (
  <div
    aria-hidden={!isOpen}
    className={cn(
      "grid",
      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
      !reduceMotion && "transition-[grid-template-rows,opacity] duration-300"
    )}
    id={contentId}
  >
    <div className="overflow-hidden sm:pl-[72px]">
      <ul className="flex list-none flex-col gap-2 pt-4">
        {item.points.map((point) => (
          <li
            className="flex items-start gap-2 text-muted-foreground text-sm leading-relaxed"
            key={`${item.id}-point-${point}`}
          >
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/40" />
            <LightweightMarkdown>{point}</LightweightMarkdown>
          </li>
        ))}
      </ul>
    </div>
  </div>
);
