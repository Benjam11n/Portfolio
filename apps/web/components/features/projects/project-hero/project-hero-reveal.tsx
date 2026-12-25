"use client";

import type { ReactNode } from "react";

import { useAnimationSkipContext } from "@/lib/contexts/animation-skip-context";
import { useShouldReduceMotion } from "@/lib/hooks/performance/use-should-reduce-motion";
import { cn } from "@/lib/utils";

export const ProjectHeroReveal = ({ children }: { children: ReactNode }) => {
  const reduceMotion = useShouldReduceMotion();
  const skip = useAnimationSkipContext() || reduceMotion;
  return (
    <div
      className={cn(
        "w-full",
        !skip &&
          "motion-safe:*:animate-rise *:nth-2:[animation-delay:60ms] *:nth-3:[animation-delay:120ms]"
      )}
    >
      {children}
    </div>
  );
};
