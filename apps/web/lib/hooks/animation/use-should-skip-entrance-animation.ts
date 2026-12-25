"use client";

import { useState } from "react";

import { useAnimationSkipContext } from "@/lib/contexts/animation-skip-context";
import { useHasHydrated } from "@/lib/hooks/ui/use-has-hydrated";

export const useShouldSkipEntranceAnimation = (thresholdMs = 1200) => {
  const skip = useAnimationSkipContext();
  const hydrated = useHasHydrated();
  const [mountedLate] = useState(
    () => typeof window !== "undefined" && performance.now() > thresholdMs
  );
  return skip || (hydrated && mountedLate);
};
