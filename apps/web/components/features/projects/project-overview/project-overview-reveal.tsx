"use client";
import { useRef, type ReactNode } from "react";

import { useScrollReveal } from "@/lib/hooks/animation/use-scroll-reveal";
import type { RevealStep } from "@/lib/hooks/animation/use-scroll-reveal";
const REVEAL_STEPS: RevealStep[] = [
  {
    from: { autoAlpha: 0, y: 20 },
    target: ".overview-text",
    to: { autoAlpha: 1, duration: 0.8, y: 0 },
  },
  {
    from: { autoAlpha: 0, scale: 0.98, y: 16 },
    position: "-=0.4",
    target: ".feature-card",
    to: {
      autoAlpha: 1,
      duration: 0.7,
      scale: 1,
      stagger: 0.08,
      y: 0,
    },
  },
  {
    from: { autoAlpha: 0, scale: 0.8 },
    position: "-=0.4",
    target: ".tech-item",
    to: { autoAlpha: 1, duration: 0.5, scale: 1, stagger: 0.05 },
  },
];

export const ProjectOverviewReveal = ({
  children,
}: {
  children: ReactNode;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  useScrollReveal(containerRef, REVEAL_STEPS);
  return (
    <div className="flex flex-col gap-8" ref={containerRef}>
      {children}
    </div>
  );
};
