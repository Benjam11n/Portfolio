"use client";

import { useRef } from "react";
import type { ReactNode } from "react";

import { useScrollReveal } from "@/lib/hooks/animation/use-scroll-reveal";
import { useShouldSkipEntranceAnimation } from "@/lib/hooks/animation/use-should-skip-entrance-animation";

const EXPERIENCE_STEPS = [
  {
    from: { autoAlpha: 0, y: 30 },
    target: ".experience-item",
    to: { autoAlpha: 1, duration: 0.5, stagger: 0.15, y: 0 },
  },
];

interface ExperienceRevealProps {
  children: ReactNode;
}

export const ExperienceReveal = ({ children }: ExperienceRevealProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldSkipEntranceAnimation = useShouldSkipEntranceAnimation();

  useScrollReveal(containerRef, EXPERIENCE_STEPS, {
    skipAnimations: shouldSkipEntranceAnimation,
    start: "top 80%",
  });

  return (
    <div className="flex flex-col gap-4" ref={containerRef}>
      {children}
    </div>
  );
};
