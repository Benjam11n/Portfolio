"use client";

import { useState } from "react";

import { ExperienceMobileToggle } from "@/components/features/experience/experience-item/experience-mobile-toggle";
import { ExperiencePoints } from "@/components/features/experience/experience-item/experience-points";
import { ExperienceSummary } from "@/components/features/experience/experience-item/experience-summary";
import {
  getExperienceAriaIds,
  getExperienceDurationLabel,
} from "@/components/features/experience/experience-item/utils";
import { Card3D } from "@/components/shared/effects/card-3d";
import { useShouldReduceMotion } from "@/lib/hooks/performance/use-should-reduce-motion";
import { useMobileDetection } from "@/lib/hooks/utils/use-mobile-detection";
import type { Experience } from "@/lib/types";

interface ExperienceItemProps {
  item: Experience;
}

export const ExperienceItem = ({ item }: ExperienceItemProps) => {
  const shouldReduceMotion = useShouldReduceMotion();
  const isMobile = useMobileDetection();
  const hasPoints = item.points.length > 0;
  const durationLabel = getExperienceDurationLabel(item);
  const ids = getExperienceAriaIds(item.id);
  const [isOpen, setIsOpen] = useState(false);

  const summary = (
    <ExperienceSummary
      durationLabel={durationLabel}
      hasPoints={hasPoints}
      headingId={ids.headingId}
      isOpen={isOpen}
      item={item}
      shouldReduceMotion={shouldReduceMotion}
    />
  );

  if (!hasPoints) {
    return (
      <Card3D className="p-4" variant="text">
        <div className="group">{summary}</div>
      </Card3D>
    );
  }

  return (
    <Card3D className="shadow-sm" variant="text">
      <button
        aria-controls={ids.contentId}
        aria-expanded={isOpen}
        aria-labelledby={ids.headingId}
        className="group block w-full cursor-pointer p-4 text-left transition-transform hover:scale-[1.005]"
        onClick={() => setIsOpen((open) => !open)}
        onKeyDown={(event) => {
          if (event.key === "Escape" && isOpen) {
            event.stopPropagation();
            setIsOpen(false);
          }
        }}
        type="button"
      >
        {summary}
        {isMobile && <ExperienceMobileToggle isOpen={isOpen} />}
        <ExperiencePoints
          contentId={ids.contentId}
          isOpen={isOpen}
          reduceMotion={shouldReduceMotion}
          item={item}
        />
      </button>
    </Card3D>
  );
};
